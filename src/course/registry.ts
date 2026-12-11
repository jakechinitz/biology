import { level0 } from './level0'
import { plannedTopics } from './plan'
import type { Topic } from './types'

/**
 * Levels 1-9: every `src/course/level<N>/<topic>.ts` file is picked up automatically (no index to edit), and the
 * topics are put in plan order. A file may export one topic or several.
 */
const modules = import.meta.glob<Record<string, unknown>>('./level[1-9]/*.ts', { eager: true })
const isTopic = (value: unknown): value is Topic =>
  typeof value === 'object' && value !== null && 'id' in value && 'problems' in value && 'body' in value
const written = new Map<string, Topic>()
for (const module of Object.values(modules)) {
  for (const value of Object.values(module)) if (isTopic(value)) written.set(value.id, value)
}
const later = plannedTopics.flatMap((planned) => {
  const topic = written.get(planned.id)
  return topic ? [topic] : []
})

/** Every written topic in the course, in course order. */
export const topics: Topic[] = [...level0, ...later]

/** Written topic files whose id is not in the plan (the course test reports these). */
export const unplanned: string[] = [...written.keys()].filter((id) => !plannedTopics.some((planned) => planned.id === id))

const byId = new Map(topics.map((topic) => [topic.id, topic]))

export function topicById(id: string): Topic | undefined {
  return byId.get(id)
}
