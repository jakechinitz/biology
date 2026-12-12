import { ancestors } from '@/course/graph'
import type { TopicMeta } from '@/course/types'

/**
 * Spaced review with implicit credit, after Math Academy's design.
 *
 * - A topic is learned in a lesson and must be passed (mastered) before the topics built on it are offered.
 * - Each mastered topic comes back for review at growing intervals.
 * - Passing a topic quietly reviews what it is built on: each prerequisite earns a share of a
 *   review ("credit"), halving with each step down the graph. A full unit of credit counts as a
 *   passed review, so advanced work keeps the basics fresh without separate drills.
 * - Failing a review brings its direct prerequisites forward, because the gap is often below.
 *
 * Everything here is a pure function of the progress record and the date, so it is easy to test.
 */

export type TopicStatus = 'new' | 'learning' | 'mastered'

export interface TopicProgress {
  status: TopicStatus
  /** Passed reviews since mastering, explicit or implicit. Sets the next interval. */
  reps: number
  /** Day the next review is due, "YYYY-MM-DD". Null until mastered. */
  due: string | null
  /** Implicit review credit earned since the last review, 0..1. */
  credit: number
  /** Problems answered and answered right, for the topic's history. */
  answered: number
  right: number
  /** Last day this topic was studied. */
  lastStudied?: string
}

export type Progress = Record<string, TopicProgress>

/** Days until the next review after `reps` passed reviews. */
export const INTERVALS = [1, 3, 7, 16, 35, 75, 150, 300]

/** How much a pass credits a prerequisite `distance` steps below. */
export function creditFor(distance: number): number {
  return distance > 4 ? 0 : 0.5 ** distance
}

export function emptyProgress(): TopicProgress {
  return { status: 'new', reps: 0, due: null, credit: 0, answered: 0, right: 0 }
}

export function progressOf(progress: Progress, id: string): TopicProgress {
  return progress[id] ?? emptyProgress()
}

export function addDays(day: string, days: number): string {
  const date = new Date(`${day}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

function interval(reps: number): number {
  return INTERVALS[Math.min(reps, INTERVALS.length - 1)]
}

/** True when every prerequisite of `topic` is mastered. */
export function isUnlocked(topic: TopicMeta, progress: Progress): boolean {
  return topic.prereqs.every((id) => progressOf(progress, id).status === 'mastered')
}

/** Topics ready to learn: not yet mastered, every prerequisite mastered. In course order. */
export function frontier<T extends TopicMeta>(topics: readonly T[], progress: Progress): T[] {
  return topics.filter((topic) => progressOf(progress, topic.id).status !== 'mastered' && isUnlocked(topic, progress))
}

/** Mastered topics due for review on `today`, most overdue first, then lowest level first. */
export function dueReviews<T extends TopicMeta>(topics: readonly T[], progress: Progress, today: string): T[] {
  return topics
    .filter((topic) => {
      const entry = progressOf(progress, topic.id)
      return entry.status === 'mastered' && entry.due !== null && entry.due <= today
    })
    .sort((a, b) => {
      const dueA = progress[a.id].due!
      const dueB = progress[b.id].due!
      return dueA === dueB ? a.level - b.level : dueA < dueB ? -1 : 1
    })
}

export interface Outcome {
  answered: number
  right: number
  passed: boolean
}

/** Records a lesson. A pass masters the topic and credits everything beneath it. */
export function recordLesson(
  topics: readonly TopicMeta[],
  progress: Progress,
  id: string,
  outcome: Outcome,
  today: string,
): Progress {
  const before = progressOf(progress, id)
  const entry: TopicProgress = {
    ...before,
    answered: before.answered + outcome.answered,
    right: before.right + outcome.right,
    lastStudied: today,
  }
  if (!outcome.passed) return { ...progress, [id]: { ...entry, status: before.status === 'mastered' ? 'mastered' : 'learning' } }
  const next = { ...progress, [id]: { ...entry, status: 'mastered' as const, reps: 0, credit: 0, due: addDays(today, interval(0)) } }
  return creditAncestors(topics, next, id, today)
}

/** Records a review. A pass pushes the next review further out and credits what lies beneath. */
export function recordReview(
  topics: readonly TopicMeta[],
  progress: Progress,
  id: string,
  outcome: Outcome,
  today: string,
): Progress {
  const before = progressOf(progress, id)
  const counted = { answered: before.answered + outcome.answered, right: before.right + outcome.right, lastStudied: today }
  if (outcome.passed) {
    const reps = before.reps + 1
    const next = { ...progress, [id]: { ...before, ...counted, reps, credit: 0, due: addDays(today, interval(reps)) } }
    return creditAncestors(topics, next, id, today)
  }
  // Failed: see it again tomorrow, step its interval back, and bring its direct prerequisites forward.
  const next: Progress = {
    ...progress,
    [id]: { ...before, ...counted, reps: Math.max(0, before.reps - 1), credit: 0, due: addDays(today, 1) },
  }
  const topic = topics.find((candidate) => candidate.id === id)
  for (const prereq of topic?.prereqs ?? []) {
    const entry = next[prereq]
    if (entry?.status !== 'mastered' || entry.due === null) continue
    const soon = addDays(today, 2)
    if (entry.due > soon) next[prereq] = { ...entry, due: soon, credit: 0 }
  }
  return next
}

/**
 * Marks topics as already known (from a test-out or placement). They start one step into the review
 * cycle, so they are checked again within a few days rather than trusted forever.
 */
export function recordTestOut(progress: Progress, ids: readonly string[], today: string): Progress {
  const next = { ...progress }
  for (const id of ids) {
    const before = progressOf(progress, id)
    if (before.status === 'mastered') continue
    next[id] = { ...before, status: 'mastered', reps: 1, credit: 0, due: addDays(today, interval(1)), lastStudied: today }
  }
  return next
}

function creditAncestors(topics: readonly TopicMeta[], progress: Progress, id: string, today: string): Progress {
  const next = { ...progress }
  for (const [ancestor, distance] of ancestors(id, topics)) {
    const entry = next[ancestor]
    if (entry?.status !== 'mastered') continue
    let credit = entry.credit + creditFor(distance)
    let { reps, due } = entry
    // A full review's worth of credit counts as a passed review.
    while (credit >= 1) {
      credit -= 1
      reps += 1
      due = addDays(today, interval(reps))
    }
    next[ancestor] = { ...entry, credit, reps, due }
  }
  return next
}

export type Task<T extends TopicMeta = TopicMeta> = { kind: 'review'; topic: T } | { kind: 'lesson'; topic: T }

/**
 * Today's plan: due reviews first (up to `maxReviews`), interleaved with new lessons
 * from the frontier so a session is never only review. Lessons come in course order.
 */
export function plan<T extends TopicMeta>(
  topics: readonly T[],
  progress: Progress,
  today: string,
  options: { maxReviews?: number; maxLessons?: number } = {},
): Task<T>[] {
  const reviews = dueReviews(topics, progress, today).slice(0, options.maxReviews ?? 8)
  const lessons = frontier(topics, progress).slice(0, options.maxLessons ?? 3)
  const tasks: Task<T>[] = []
  // Two reviews, then a lesson, so new material is never buried.
  let r = 0
  let l = 0
  while (r < reviews.length || l < lessons.length) {
    for (let i = 0; i < 2 && r < reviews.length; i++) tasks.push({ kind: 'review', topic: reviews[r++] })
    if (l < lessons.length) tasks.push({ kind: 'lesson', topic: lessons[l++] })
  }
  return tasks
}
