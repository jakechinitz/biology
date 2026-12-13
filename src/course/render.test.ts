import katex from 'katex'
import { expect, test } from 'vitest'
import { topics } from './registry'
import { createRng } from './rng'
import { parseMarkdown, parseInline } from '@/shared/markdown/parse'

function collectMath(node: unknown, out: string[]) {
  if (Array.isArray(node)) node.forEach((n) => collectMath(n, out))
  else if (node && typeof node === 'object') {
    const n = node as Record<string, unknown>
    if (n.kind === 'math' && typeof n.tex === 'string') out.push(n.tex)
    Object.values(n).forEach((v) => collectMath(v, out))
  }
}
function check(md: string, where: string, errors: string[]) {
  const math: string[] = []
  collectMath(parseMarkdown(md), math)
  // Inline nodes inside blocks are parsed lazily in some renderers; parse each line inline too.
  for (const line of md.split('\n')) collectMath(parseInline(line), math)
  for (const tex of math) {
    try { katex.renderToString(tex, { throwOnError: true }) } catch (e) { errors.push(`${where}: ${(e as Error).message.slice(0, 120)}`) }
  }
}
test('all topic markdown renders', { timeout: 600_000 }, () => {
  const errors: string[] = []
  for (const t of topics) {
    const body = t.body.flatMap((b) =>
      b.kind === 'check' ? [b.prompt, b.explanation] : 'md' in b ? [b.md] : [],
    )
    const texts = [t.why, ...body, t.worked.problem, ...t.worked.steps, t.worked.answer]
    texts.forEach((md) => check(md, t.id, errors))
    for (const g of t.problems) for (let s = 1; s <= 30; s++) {
      const p = g.make(createRng(s)) as unknown as Record<string, unknown>
      for (const k of ['prompt', 'solution', 'hint']) if (typeof p[k] === 'string') check(p[k] as string, `${t.id}/${g.id}/${k}`, errors)
      if (Array.isArray(p.options)) (p.options as string[]).forEach((o) => check(o, `${t.id}/${g.id}/opt`, errors))
    }
  }
  expect([...new Set(errors)].slice(0, 20)).toEqual([])
})
