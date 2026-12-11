import { level0 } from './level0'
import type { Topic } from './types'

/** Every topic in the course, in course order. Add a level by importing its list here. */
export const topics: Topic[] = [...level0]

const byId = new Map(topics.map((topic) => [topic.id, topic]))

export function topicById(id: string): Topic | undefined {
  return byId.get(id)
}
