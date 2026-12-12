import type { TopicMeta } from '@/course/types'
import { isUnlocked, progressOf, type Progress } from './scheduler'

/**
 * How a topic looks to the learner right now, for the map and topic pages. Nothing is locked: 'ahead' only means
 * some of what it builds on is not mastered yet, so the daily plan will not suggest it yet. Any topic can be started.
 */
export type DisplayStatus = 'ahead' | 'available' | 'learning' | 'mastered' | 'due'

export function displayStatus(topic: TopicMeta, progress: Progress, today: string): DisplayStatus {
  const entry = progressOf(progress, topic.id)
  if (entry.status === 'mastered') return entry.due !== null && entry.due <= today ? 'due' : 'mastered'
  if (!isUnlocked(topic, progress)) return 'ahead'
  return entry.status === 'learning' ? 'learning' : 'available'
}

export const STATUS_LABEL: Record<DisplayStatus, string> = {
  ahead: 'Ahead',
  available: 'Ready to learn',
  learning: 'In progress',
  mastered: 'Mastered',
  due: 'Review due',
}
