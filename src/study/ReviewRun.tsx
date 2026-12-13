import type { Topic } from '@/course/types'
import { LessonRun } from './LessonRun'

export function ReviewRun({ topic }: { topic: Topic }) {
  return <LessonRun topic={topic} review />
}
