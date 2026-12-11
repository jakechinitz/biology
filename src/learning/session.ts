import { createRng, randomSeed } from '@/course/rng'
import type { Problem, ProblemGenerator, Topic } from '@/course/types'

/**
 * The rules of a lesson, a review and a test-out, kept apart from the screens.
 *
 * - Lesson: problems keep coming, cycling through the topic's generators, until the learner has
 *   3 right (passed) or 3 wrong (not yet: the explanation is worth rereading before trying again).
 * - Review: 3 problems from different generators; 2 right passes.
 * - Test-out: one problem per topic; each one answered right is marked as known.
 */

export const LESSON_TARGET = 3
export const LESSON_MISSES = 3
export const REVIEW_LENGTH = 3
export const REVIEW_PASS = 2

export interface Asked {
  generatorId: string
  seed: number
  problem: Problem
}

/** A problem from a generator with a fresh seed. */
export function ask(generator: ProblemGenerator, seed = randomSeed()): Asked {
  return { generatorId: generator.id, seed, problem: generator.make(createRng(seed)) }
}

/** Generators suited to timed practice: free-response questions are left for lessons. */
export function practiceGenerators(topic: Topic): ProblemGenerator[] {
  const auto = topic.problems.filter((generator) => generator.make(createRng(1)).kind !== 'explain')
  return auto.length > 0 ? auto : topic.problems
}

/**
 * The order generators are used in a lesson: shuffled, but the topic's explain question (if any)
 * comes last, after the learner has worked a few numbers.
 */
export function lessonOrder(topic: Topic, seed = randomSeed()): ProblemGenerator[] {
  const rng = createRng(seed)
  const auto = practiceGenerators(topic)
  const explain = topic.problems.filter((generator) => !auto.includes(generator))
  return [...rng.shuffle(auto), ...explain]
}

export type LessonState = 'practising' | 'passed' | 'failed'

export function lessonState(right: number, wrong: number): LessonState {
  if (right >= LESSON_TARGET) return 'passed'
  if (wrong >= LESSON_MISSES) return 'failed'
  return 'practising'
}

/** Three different generators for a review, chosen at random. */
export function reviewSet(topic: Topic, seed = randomSeed()): Asked[] {
  const rng = createRng(seed)
  const generators = rng.shuffle(practiceGenerators(topic))
  const chosen: ProblemGenerator[] = []
  for (let i = 0; i < REVIEW_LENGTH; i++) chosen.push(generators[i % generators.length])
  return chosen.map((generator) => ask(generator, Math.floor(rng.next() * 2 ** 32)))
}

export function reviewPassed(right: number): boolean {
  return right >= REVIEW_PASS
}

/** One practice problem per topic, for testing out of a unit. */
export function testOutSet(topics: readonly Topic[], seed = randomSeed()): { topic: Topic; asked: Asked }[] {
  const rng = createRng(seed)
  return topics.map((topic) => ({
    topic,
    asked: ask(rng.pick(practiceGenerators(topic)), Math.floor(rng.next() * 2 ** 32)),
  }))
}
