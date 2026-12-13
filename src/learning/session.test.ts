import { expect, test, describe, it } from 'vitest'
import { topics } from '@/course/registry'
import { questionSet, requirements, score } from './session'
import { emptyProgress } from './scheduler'
import { streak } from './store'
import { createRng } from '@/course/rng'

test('every course topic has reachable, varied assessments', () => {
  for (const topic of topics) {
    const written = topic.problems.filter(g => g.make(createRng(1)).kind === 'explain')
    for (const mode of ['lesson', 'review', 'testout'] as const) {
      const set = questionSet(topic, mode, undefined, 11)
      expect(new Set(set.map(q => q.generatorId)).size, topic.id).toBe(requirements[mode].length)
      expect(score(mode, set, set.map(() => true)).passed, topic.id).toBe(true)
      expect(score(mode, set, set.map(q => q.problem.kind === 'numeric')).passed).toBe(false)
      expect(score(mode, set, set.map(q => q.problem.kind !== 'numeric')).passed).toBe(false)
      if (mode !== 'review' && written.length) {
        expect(set.some(q => q.generatorId === written[0].id), topic.id).toBe(true)
        expect(score(mode, set, set.map(q => q.problem.kind !== 'explain')).passed).toBe(false)
      }
    }
  }
}, 30000)

test('an unresolved calculation returns even with a different seed', () => {
  const topic = topics[0]
  const id = questionSet(topic, 'lesson').find(q => q.problem.kind === 'numeric')!.generatorId
  const progress = { ...emptyProgress(), missed: [id], recent: [id] }
  for (let seed = 1; seed <= 20; seed++)
    expect(questionSet(topic, 'review', progress, seed).some(q => q.generatorId === id)).toBe(true)
})

describe('streak', () => {
  it('counts consecutive days with XP, allowing today to be empty so far', () => {
    expect(streak({ '2026-12-09': 5, '2026-12-10': 3 }, '2026-12-11')).toBe(2)
    expect(streak({ '2026-12-09': 5, '2026-12-11': 3 }, '2026-12-11')).toBe(1)
    expect(streak({}, '2026-12-11')).toBe(0)
  })
})
