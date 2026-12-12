import { topicMetas as topics } from '@/course/meta'
import { dayKey } from '@/shared/format'
import { createStore } from '@/shared/storage/documents'
import { addDays, recordLesson, recordReview, recordTestOut, type Outcome, type Progress } from './scheduler'

/** Everything the app remembers about the learner. One store, so backups catch all of it. */
export interface LearnerState {
  topics: Progress
  /** XP earned per day, "YYYY-MM-DD" → XP. Roughly one XP per minute of focused work. */
  xp: Record<string, number>
}

export const learner = createStore<LearnerState>('learner', { topics: {}, xp: {} })

export function today(): string {
  return dayKey()
}

function addXp(state: LearnerState, amount: number): LearnerState {
  const day = today()
  return { ...state, xp: { ...state.xp, [day]: (state.xp[day] ?? 0) + Math.max(0, Math.round(amount)) } }
}

export function finishLesson(topicId: string, outcome: Outcome, minutes: number) {
  learner.update((state) =>
    addXp({ ...state, topics: recordLesson(topics, state.topics, topicId, outcome, today()) }, outcome.passed ? minutes : minutes / 3),
  )
}

export function finishReview(topicId: string, outcome: Outcome, minutes: number) {
  learner.update((state) =>
    addXp({ ...state, topics: recordReview(topics, state.topics, topicId, outcome, today()) }, minutes / 3),
  )
}

export function finishTestOut(knownIds: string[], answered: number) {
  learner.update((state) => addXp({ ...state, topics: recordTestOut(state.topics, knownIds, today()) }, answered))
}

/** Days in a row, ending today or yesterday, with any XP earned. */
export function streak(xp: Record<string, number>, day = today()): number {
  let count = 0
  let cursor = (xp[day] ?? 0) > 0 ? day : addDays(day, -1)
  while ((xp[cursor] ?? 0) > 0) {
    count++
    cursor = addDays(cursor, -1)
  }
  return count
}
