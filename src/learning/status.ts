import type { Topic } from '@/course/types'
import { isUnlocked, progressOf, type Progress } from './scheduler'

/** How a topic looks to the learner right now, for the map and topic pages. */
export type DisplayStatus = 'locked' | 'available' | 'learning' | 'mastered' | 'due'

export function displayStatus(topic: Topic, progress: Progress, today: string): DisplayStatus {
  const entry = progressOf(progress, topic.id)
  if (entry.status === 'mastered') return entry.due !== null && entry.due <= today ? 'due' : 'mastered'
  if (!isUnlocked(topic, progress)) return 'locked'
  return entry.status === 'learning' ? 'learning' : 'available'
}

export const STATUS_LABEL: Record<DisplayStatus, string> = {
  locked: 'Locked',
  available: 'Ready to learn',
  learning: 'In progress',
  mastered: 'Mastered',
  due: 'Review due',
}
