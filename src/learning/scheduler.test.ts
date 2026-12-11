import { describe, expect, it } from 'vitest'
import type { Topic } from '@/course/types'
import {
  addDays,
  dueReviews,
  frontier,
  plan,
  recordLesson,
  recordReview,
  recordTestOut,
  type Progress,
} from './scheduler'

const topic = (id: string, prereqs: string[] = []): Topic => ({
  id,
  level: 0,
  unit: 'u',
  title: id,
  summary: '',
  prereqs,
  minutes: 10,
  why: '',
  body: [],
  worked: { problem: '', steps: [], answer: '' },
  problems: [],
  sources: [],
})

// a ← b ← c ← d (d builds on c, which builds on b, which builds on a)
const course = [topic('a'), topic('b', ['a']), topic('c', ['b']), topic('d', ['c'])]
const pass = { answered: 3, right: 3, passed: true }
const fail = { answered: 3, right: 0, passed: false }
const today = '2026-12-11'

function masterAll(ids: string[], day = today): Progress {
  return ids.reduce<Progress>((progress, id) => recordLesson(course, progress, id, pass, day), {})
}

describe('frontier', () => {
  it('offers only topics whose prerequisites are mastered', () => {
    expect(frontier(course, {}).map((t) => t.id)).toEqual(['a'])
    expect(frontier(course, masterAll(['a'])).map((t) => t.id)).toEqual(['b'])
  })

  it('keeps a failed lesson on the frontier', () => {
    const progress = recordLesson(course, {}, 'a', fail, today)
    expect(progress.a.status).toBe('learning')
    expect(frontier(course, progress).map((t) => t.id)).toEqual(['a'])
  })
})

describe('reviews', () => {
  it('schedules the first review one day after mastering', () => {
    const progress = masterAll(['a'])
    expect(progress.a.due).toBe(addDays(today, 1))
    expect(dueReviews(course, progress, today)).toEqual([])
    expect(dueReviews(course, progress, addDays(today, 1)).map((t) => t.id)).toEqual(['a'])
  })

  it('stretches the interval with each passed review', () => {
    let progress = masterAll(['a'])
    progress = recordReview(course, progress, 'a', pass, addDays(today, 1))
    expect(progress.a.due).toBe(addDays(today, 1 + 3))
    progress = recordReview(course, progress, 'a', pass, addDays(today, 4))
    expect(progress.a.due).toBe(addDays(today, 4 + 7))
  })

  it('brings a failed topic back tomorrow and its prerequisites forward', () => {
    let progress = masterAll(['a', 'b'])
    // push a far into the future
    progress = { ...progress, a: { ...progress.a, due: addDays(today, 60) } }
    progress = recordReview(course, progress, 'b', fail, today)
    expect(progress.b.due).toBe(addDays(today, 1))
    expect(progress.a.due).toBe(addDays(today, 2))
  })
})

describe('implicit credit', () => {
  it('counts passes on advanced topics as reviews of the basics', () => {
    let progress = masterAll(['a', 'b', 'c'])
    const aBefore = progress.a
    // b passed (credits a 0.5), c passed (credits b 0.5, a 0.25): a has 0.75 so far.
    expect(aBefore.credit).toBeCloseTo(0.75)
    progress = recordLesson(course, progress, 'd', pass, today) // a +0.125
    progress = recordReview(course, progress, 'b', pass, today) // a +0.5 → past 1
    expect(progress.a.reps).toBe(1)
    expect(progress.a.credit).toBeCloseTo(0.375)
    expect(progress.a.due).toBe(addDays(today, 3))
  })
})

describe('test-out', () => {
  it('masters topics but checks them again within days', () => {
    const progress = recordTestOut({}, ['a', 'b'], today)
    expect(progress.a.status).toBe('mastered')
    expect(progress.a.due).toBe(addDays(today, 3))
  })
})

describe('plan', () => {
  it('interleaves reviews with new lessons', () => {
    let progress = masterAll(['a', 'b', 'c'])
    const tomorrow = addDays(today, 1)
    const tasks = plan(course, progress, tomorrow)
    expect(tasks.map((task) => `${task.kind}:${task.topic.id}`)).toEqual([
      'review:a',
      'review:b',
      'lesson:d',
      'review:c',
    ])
    progress = recordLesson(course, progress, 'd', pass, tomorrow)
    expect(plan(course, progress, tomorrow).some((task) => task.kind === 'lesson')).toBe(false)
  })
})
