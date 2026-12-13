import { describe, expect, it } from 'vitest'
import type { Topic } from '@/course/types'
import {
  addDays,
  dueReviews,
  frontier,
  plan,
  recordLesson,
  recordReview,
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

function passLessons(ids: string[], day = today): Progress {
  return ids.reduce<Progress>((progress, id) => recordLesson(progress, id, pass, day), {})
}

describe('frontier', () => {
  it('offers only topics whose prerequisites have been passed', () => {
    expect(frontier(course, {}).map((t) => t.id)).toEqual(['a'])
    expect(frontier(course, passLessons(['a'])).map((t) => t.id)).toEqual(['b'])
  })

  it('keeps a failed lesson on the frontier', () => {
    const progress = recordLesson({}, 'a', fail, today)
    expect(progress.a.status).toBe('learning')
    expect(frontier(course, progress).map((t) => t.id)).toEqual(['a'])
  })
})

describe('reviews', () => {
  it('schedules the first review one day after passing a lesson', () => {
    const progress = passLessons(['a'])
    expect(progress.a.due).toBe(addDays(today, 1))
    expect(dueReviews(course, progress, today)).toEqual([])
    expect(dueReviews(course, progress, addDays(today, 1)).map((t) => t.id)).toEqual(['a'])
  })

  it('stretches the interval with each passed review', () => {
    let progress = passLessons(['a'])
    progress = recordReview(course, progress, 'a', pass, addDays(today, 1))
    expect(progress.a.due).toBe(addDays(today, 1 + 3))
    progress = recordReview(course, progress, 'a', pass, addDays(today, 4))
    expect(progress.a.due).toBe(addDays(today, 4 + 7))
  })

  it('brings a failed topic back tomorrow and its prerequisites forward', () => {
    let progress = passLessons(['a', 'b'], addDays(today, -1))
    // push a far into the future
    progress = { ...progress, a: { ...progress.a, due: addDays(today, 60) } }
    progress = recordReview(course, progress, 'b', fail, today)
    expect(progress.b.due).toBe(addDays(today, 1))
    expect(progress.a.due).toBe(addDays(today, 2))
  })
})

describe('direct recall', () => {
  it('keeps the first review due even after related lessons and extra practice', () => {
    let progress = passLessons(['a', 'b', 'c', 'd'])
    progress = recordReview(course, progress, 'a', pass, today)
    expect(progress.a.status).toBe('pending')
    expect(progress.a.reps).toBe(0)
    expect(progress.a.due).toBe(addDays(today, 1))
    progress = recordReview(course, progress, 'a', pass, addDays(today, 1))
    expect(progress.a.status).toBe('mastered')
    expect(progress.a.reps).toBe(1)
    progress = recordReview(course, progress, 'a', pass, addDays(today, 1))
    expect(progress.a.reps).toBe(1)
    progress = recordReview(course, progress, 'a', fail, addDays(today, 4))
    expect(progress.a.status).toBe('pending')
    expect(progress.a.due).toBe(addDays(today, 5))
  })

  it('tracks errors by generator until a correct attempt', () => {
    const attempt = (correct: boolean) => ({ ...pass, attempts: [{ id: 'units', correct }] })
    const progress = recordLesson({}, 'a', attempt(false), today)
    expect(progress.a.missed).toEqual(['units'])
    const next = recordReview(course, progress, 'a', attempt(true), addDays(today, 1))
    expect(next.a.missed).toEqual([])
    expect(progress.a.missed).toEqual(['units'])
  })
})

describe('plan', () => {
  it('interleaves reviews with new lessons', () => {
    let progress = passLessons(['a', 'b', 'c'])
    const tomorrow = addDays(today, 1)
    const tasks = plan(course, progress, tomorrow)
    expect(tasks.map((task) => `${task.kind}:${task.topic.id}`)).toEqual([
      'review:a',
      'review:b',
      'lesson:d',
      'review:c',
    ])
    progress = recordLesson(progress, 'd', pass, tomorrow)
    expect(plan(course, progress, tomorrow).some((task) => task.kind === 'lesson')).toBe(false)
  })
})
