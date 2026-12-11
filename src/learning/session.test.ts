import { describe, expect, it } from 'vitest'
import type { Topic } from '@/course/types'
import { lessonOrder, lessonState, reviewSet } from './session'
import { streak } from './store'

const generator = (id: string, kind: 'numeric' | 'explain' = 'numeric') => ({
  id,
  make: () =>
    kind === 'numeric'
      ? { kind: 'numeric' as const, prompt: 'p', solution: 's', answer: 1 }
      : { kind: 'explain' as const, prompt: 'p', solution: 's', modelAnswer: 'm', rubric: ['r'] },
})

const topic = {
  id: 't',
  problems: [generator('a'), generator('b'), generator('c'), generator('why', 'explain')],
} as unknown as Topic

describe('lessons', () => {
  it('passes at three right and fails at three wrong', () => {
    expect(lessonState(2, 2)).toBe('practising')
    expect(lessonState(3, 2)).toBe('passed')
    expect(lessonState(1, 3)).toBe('failed')
  })

  it('puts the free-response question last', () => {
    expect(lessonOrder(topic, 42).at(-1)!.id).toBe('why')
  })
})

describe('reviews', () => {
  it('uses three different auto-graded generators', () => {
    const set = reviewSet(topic, 7)
    expect(set).toHaveLength(3)
    expect(new Set(set.map((asked) => asked.generatorId)).size).toBe(3)
    expect(set.every((asked) => asked.problem.kind !== 'explain')).toBe(true)
  })
})

describe('streak', () => {
  it('counts consecutive days with XP, allowing today to be empty so far', () => {
    expect(streak({ '2026-12-09': 5, '2026-12-10': 3 }, '2026-12-11')).toBe(2)
    expect(streak({ '2026-12-09': 5, '2026-12-11': 3 }, '2026-12-11')).toBe(1)
    expect(streak({}, '2026-12-11')).toBe(0)
  })
})
