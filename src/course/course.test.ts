import { describe, expect, it } from 'vitest'
import { validateCourse } from './graph'
import { levels } from './levels'
import { plannedTopics } from './plan'
import { topics, unplanned } from './registry'
import { createRng } from './rng'
import type { Problem } from './types'
import { sims } from '@/sims/registry'
import { catalog, mediaById } from '@/media/catalog'

/**
 * Checks the whole course: a valid graph, and every problem generator producing a
 * well-formed problem for many seeds. Run after adding or editing any topic.
 */
describe('course', () => {
  it('is a valid knowledge graph', () => {
    // Prerequisites may point at topics not written yet while a level is in progress;
    // those are reported here so they are never forgotten.
    expect(validateCourse(topics, levels, new Set(plannedTopics.map((topic) => topic.id)))).toEqual([])
  })

  it('matches the plan: every written topic is planned, with the planned level, unit and prerequisites', () => {
    expect(unplanned).toEqual([])
    const mismatches = topics.flatMap((topic) => {
      const planned = plannedTopics.find((candidate) => candidate.id === topic.id)
      if (!planned) return []
      const same =
        planned.level === topic.level &&
        planned.unit === topic.unit &&
        [...planned.prereqs].sort().join() === [...topic.prereqs].sort().join()
      return same ? [] : [topic.id]
    })
    expect(mismatches).toEqual([])
  })

  for (const topic of topics) {
    describe(topic.id, () => {
      it('has the parts every topic needs', () => {
        expect(topic.title.length).toBeGreaterThan(5)
        expect(topic.summary.length).toBeGreaterThan(10)
        expect(topic.why.length).toBeGreaterThan(40)
        expect(topic.body.length).toBeGreaterThan(0)
        expect(topic.worked.steps.length).toBeGreaterThan(0)
        expect(topic.problems.length).toBeGreaterThanOrEqual(4)
        expect(topic.sources.length).toBeGreaterThan(0)
        expect(new Set(topic.problems.map((p) => p.id)).size).toBe(topic.problems.length)
        expect(topic.minutes).toBeGreaterThan(0)
      })

      it('uses only simulations and clips that exist', () => {
        const simIds = topic.body.flatMap((block) => (block.kind === 'sim' ? [block.sim] : []))
        const mediaIds = [...(topic.media ?? []), ...topic.body.flatMap((block) => (block.kind === 'media' ? [block.id] : []))]
        expect(simIds.filter((id) => !sims[id])).toEqual([])
        expect(mediaIds.filter((id) => !mediaById(id))).toEqual([])
      })

      for (const generator of topic.problems) {
        it(`problem "${generator.id}" is well formed for 200 seeds`, () => {
          for (let seed = 1; seed <= 200; seed++) checkProblem(generator.make(createRng(seed)))
        })
      }
    })
  }
})

function checkProblem(problem: Problem) {
  expect(problem.prompt.length).toBeGreaterThan(10)
  expect(problem.solution.length).toBeGreaterThan(3)
  expect(problem.prompt).not.toMatch(/NaN|undefined|Infinity|\[object/)
  expect(problem.solution).not.toMatch(/NaN|undefined|Infinity|\[object/)
  switch (problem.kind) {
    case 'numeric':
      expect(Number.isFinite(problem.answer)).toBe(true)
      expect(problem.answer).not.toBe(0)
      if (problem.tolerance !== undefined) expect(problem.tolerance).toBeGreaterThan(0)
      break
    case 'choice':
      expect(problem.options.length).toBeGreaterThanOrEqual(2)
      expect(problem.correct).toBeGreaterThanOrEqual(0)
      expect(problem.correct).toBeLessThan(problem.options.length)
      expect(new Set(problem.options).size).toBe(problem.options.length)
      break
    case 'order':
      expect(problem.items.length).toBeGreaterThanOrEqual(3)
      expect(new Set(problem.items).size).toBe(problem.items.length)
      break
    case 'explain':
      expect(problem.modelAnswer.length).toBeGreaterThan(40)
      expect(problem.rubric.length).toBeGreaterThan(0)
      break
  }
}

describe('the media catalog', () => {
  it('gives every item the fields its card shows', () => {
    const problems = catalog.flatMap((item) => {
      const missing: string[] = []
      if (!item.title || !item.shows || !item.nature) missing.push('title/shows/nature')
      if (item.kind === 'image' && (!item.url || !item.page || !item.credit || !item.license)) missing.push('image fields')
      if (item.kind === 'youtube' && (!item.videoId || !item.channel)) missing.push('video fields')
      return missing.length ? [`${item.id}: ${missing.join(', ')}`] : []
    })
    expect(problems).toEqual([])
  })

  it('has no duplicate ids and tags only real topic ids', () => {
    const ids = catalog.map((item) => item.id)
    expect(ids.length).toBe(new Set(ids).size)
    const known = new Set([...topics.map((topic) => topic.id), ...plannedTopics.map((topic) => topic.id)])
    const unknown = [...new Set(catalog.flatMap((item) => item.topics.filter((id) => !known.has(id))))]
    expect(unknown).toEqual([])
  })
})
