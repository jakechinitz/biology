import { describe, expect, it } from 'vitest'
import { createRng } from './rng'
import { topics } from './registry'
import type { Problem, Topic } from './types'

/**
 * Guards the two ways a number reaches the page looking wrong, both of which have happened:
 *
 * - `fmt()` returns LaTeX (`6.05 \times 10^{7}`) for anything at or past 1e5 or below 1e-3, so using it outside a
 *   `$…$` span prints the backslashes. Inside a span, `num()` does the same in reverse: it adds its own `$`, which
 *   closes the span early.
 * - Interpolating raw JavaScript arithmetic prints `1.3599999999999999`. Every number shown goes through `fmt` or
 *   `num`.
 *
 * Both are invisible in the source and obvious on the page, which is why they are checked here rather than by eye.
 */

/** The markdown parser's own closing-delimiter search: a backslash escapes the next character. */
function findClosing(text: string, from: number): number {
  for (let i = from; i < text.length; i += 1) {
    if (text[i] === '\\') {
      i += 1
      continue
    }
    if (text[i] === '$') return i
  }
  return -1
}

/** What is left after removing the maths, i.e. the text KaTeX never sees. */
function outsideMath(text: string): string {
  let out = ''
  let i = 0
  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2
      continue
    }
    if (text.startsWith('$$', i)) {
      const end = text.indexOf('$$', i + 2)
      if (end > i + 2) {
        i = end + 2
        continue
      }
    }
    if (text[i] === '$') {
      const end = findClosing(text, i + 1)
      if (end > i + 1) {
        i = end + 1
        continue
      }
    }
    out += text[i]
    i += 1
  }
  return out
}

const COMMANDS =
  /\\(frac|times|cdot|approx|sim|leq?|geq?|neq?|pm|mu|alpha|beta|gamma|delta|Delta|sigma|lambda|sqrt|text|mathrm|log|ln|exp|left|right)\b/

function faults(text: string | undefined): string[] {
  if (!text) return []
  const found: string[] = []
  const bare = outsideMath(text)
  const command = COMMANDS.exec(bare)
  if (command) found.push(`LaTeX "${command[0]}" outside maths`)
  if (bare.includes('$')) found.push('unclosed $')
  const float = /\d\.\d*(?:0{6,}|9{6,})\d/.exec(text)
  if (float) found.push(`unrounded float "${float[0]}"`)
  if (/\bNaN\b|\bundefined\b|\[object [A-Z]/.test(text)) found.push('NaN or undefined')
  return found
}

function problemText(problem: Problem): [string, string | undefined][] {
  const parts: [string, string | undefined][] = [
    ['prompt', problem.prompt],
    ['solution', problem.solution],
    ['hint', problem.hint],
  ]
  if (problem.kind === 'choice') problem.options.forEach((option, i) => parts.push([`option ${i}`, option]))
  if (problem.kind === 'order') problem.items.forEach((item, i) => parts.push([`item ${i}`, item]))
  if (problem.kind === 'explain') {
    parts.push(['model answer', problem.modelAnswer])
    problem.rubric.forEach((point, i) => parts.push([`rubric ${i}`, point]))
  }
  return parts
}

function topicFaults(topic: Topic): string[] {
  const found: string[] = []
  const add = (where: string, text: string | undefined) => {
    for (const fault of faults(text)) found.push(`${topic.id} ${where}: ${fault}`)
  }
  add('why', topic.why)
  add('summary', topic.summary)
  topic.body.forEach((block, i) => {
    const fields = block as unknown as Record<string, unknown>
    for (const key of ['md', 'text', 'caption', 'title', 'prompt', 'explanation']) {
      if (typeof fields[key] === 'string') add(`body[${i}].${key}`, fields[key] as string)
    }
  })
  const worked = topic.worked as unknown as { problem?: string; steps?: string[]; answer?: string }
  add('worked problem', worked.problem)
  worked.steps?.forEach((step, i) => add(`worked step ${i}`, step))
  add('worked answer', worked.answer)
  for (const generator of topic.problems) {
    // 120 seeds: `fmt` switches to LaTeX by magnitude, so the bug only shows for some of a generator's values.
    for (let seed = 1; seed <= 120; seed += 1) {
      const problem = generator.make(createRng(seed))
      for (const [where, text] of problemText(problem)) add(`${generator.id} seed ${seed} ${where}`, text)
    }
  }
  return found
}

describe('what reaches the page', () => {
  it('never shows raw LaTeX, an unclosed $, or an unrounded float', () => {
    const found = topics.flatMap(topicFaults)
    expect(found.slice(0, 20).join('\n')).toBe('')
  }, 120_000)
})
