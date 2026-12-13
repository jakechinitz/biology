import type { TopicMeta } from '@/course/types'

// A first pass unlocks further study. Only a due review demonstrates retention.
export type TopicStatus = 'pending' | 'new' | 'learning' | 'mastered'

export interface TopicProgress {
  status: TopicStatus
  missed?: string[]
  recent?: string[]
  /** Successful scheduled reviews. Sets the next interval. */
  reps: number
  /** Day the next review is due, "YYYY-MM-DD". Null until the first pass. */
  due: string | null
  /** Legacy saves include this field. New reviews always use direct recall. */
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

export function learned(entry?: TopicProgress): boolean {
  return entry?.status === 'mastered' || entry?.status === 'pending'
}
export function isUnlocked(topic: TopicMeta, progress: Progress): boolean {
  return topic.prereqs.every((id) => learned(progress[id]))
}

/** Topics ready to learn: not yet passed, every prerequisite passed. In course order. */
export function frontier<T extends TopicMeta>(topics: readonly T[], progress: Progress): T[] {
  return topics.filter((topic) => !learned(progress[topic.id]) && isUnlocked(topic, progress))
}

/** Topics due for review on `today`, most overdue first, then lowest level first. */
export function dueReviews<T extends TopicMeta>(topics: readonly T[], progress: Progress, today: string): T[] {
  return topics
    .filter((topic) => {
      const entry = progressOf(progress, topic.id)
      return learned(entry) && entry.due !== null && entry.due <= today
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
  attempts?: { id: string; correct: boolean }[]
}

/** Store generator ids only, never free text. Keep oldest unresolved mistakes first. */
function counted(before: TopicProgress, outcome: Outcome, today: string): TopicProgress {
  const recent = new Set(before.recent)
  const missed = new Set(before.missed)
  for (const attempt of outcome.attempts ?? []) {
    recent.delete(attempt.id)
    recent.add(attempt.id)
    missed.delete(attempt.id)
    if (!attempt.correct) missed.add(attempt.id)
  }
  return { ...before, recent: [...recent], missed: [...missed], lastStudied: today,
    answered: before.answered + outcome.answered, right: before.right + outcome.right }
}

export function recordLesson(
  progress: Progress, id: string, outcome: Outcome, today: string,
): Progress {
  const entry = counted(progressOf(progress, id), outcome, today)
  if (!learned(entry)) {
    entry.status = outcome.passed ? 'pending' : 'learning'
    if (outcome.passed) entry.due = addDays(today, 1)
  }
  return { ...progress, [id]: entry }
}

export function recordReview(
  topics: readonly TopicMeta[], progress: Progress, id: string, outcome: Outcome, today: string,
): Progress {
  const entry = counted(progressOf(progress, id), outcome, today)
  const next = { ...progress, [id]: entry }
  // Extra practice cannot satisfy a future review or bypass the lesson via a direct URL.
  if (!learned(entry) || !entry.due || entry.due > today) return next
  entry.credit = 0
  if (outcome.passed) {
    entry.status = 'mastered'
    entry.reps++
    entry.due = addDays(today, interval(entry.reps))
    return next
  }
  entry.status = 'pending'
  entry.reps = Math.max(0, entry.reps - 1)
  entry.due = addDays(today, 1)
  for (const prereq of topics.find(t => t.id === id)?.prereqs ?? []) {
    const prior = next[prereq]
    const soon = addDays(today, 2)
    if (prior?.due && prior.due > soon) next[prereq] = { ...prior, due: soon }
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
