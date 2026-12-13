import { createRng, randomSeed } from '@/course/rng'
import type { Problem, ProblemGenerator, Topic } from '@/course/types'
import type { Outcome, TopicProgress } from './scheduler'

export interface Asked {
  generatorId: string
  seed: number
  problem: Problem
}

export function ask(generator: ProblemGenerator, seed = randomSeed()): Asked {
  return { generatorId: generator.id, seed, problem: generator.make(createRng(seed)) }
}

export type Mode = 'lesson' | 'review' | 'testout'
export const requirements = {
  lesson: { length: 5, pass: 4 },
  review: { length: 3, pass: 2 },
  testout: { length: 2, pass: 2 },
}

/** Prioritise unresolved errors, then the least recently seen questions. Ties are random. */
export function questionSet(topic: Topic, mode: Mode, progress?: TopicProgress, seed = randomSeed()): Asked[] {
  const rng = createRng(seed)
  const rank = (id: string) => {
    const miss = progress?.missed?.indexOf(id) ?? -1
    return miss >= 0 ? miss : (progress?.missed?.length ?? 0) + 1 + (progress?.recent?.indexOf(id) ?? -1)
  }
  const pool = rng.shuffle(topic.problems).map(g => ask(g, Math.floor(rng.next() * 2 ** 32)))
    .sort((a, b) => rank(a.generatorId) - rank(b.generatorId))
  const chosen: Asked[] = []
  function take(matches: (p: Problem) => boolean) {
    const index = pool.findIndex(q => matches(q.problem))
    if (index >= 0) chosen.push(...pool.splice(index, 1))
  }
  take(p => p.kind === 'numeric')
  if (mode !== 'review' && pool.some(q => q.problem.kind === 'explain')) take(p => p.kind === 'explain')
  if (mode === 'lesson' || !chosen.some(q => q.problem.kind !== 'numeric')) take(p => p.kind !== 'numeric')
  const rest = pool.filter(q => q.problem.kind !== 'explain')
  return rng.shuffle([...chosen, ...rest.slice(0, requirements[mode].length - chosen.length)])
}

export function score(mode: Mode, set: Asked[], results: boolean[]): Outcome {
  const correct = set.filter((_, i) => results[i])
  const { length, pass } = requirements[mode]
  const passed = results.length === length && set.length === length && correct.length >= pass
    && correct.some(q => q.problem.kind === 'numeric')
    && correct.some(q => q.problem.kind !== 'numeric')
    && set.every((q, i) => q.problem.kind !== 'explain' || results[i])
  return {
    answered: results.length, right: correct.length, passed,
    attempts: set.slice(0, results.length).map((q, i) => ({ id: q.generatorId, correct: results[i] })),
  }
}
