import { plannedTopics } from './plan'
import { topicMetas } from './meta.gen'
import type { TopicMeta } from './types'

/**
 * The course map without the course content. Everything that draws the map or schedules work — the home page, the
 * course list, the knowledge graph, the daily plan, progress — uses these. The topics themselves (text, worked
 * examples, problem generators, sources) load a level at a time from `content.ts` when a topic is opened.
 */
export { topicMetas }

const byId = new Map(topicMetas.map((meta) => [meta.id, meta]))

export function metaById(id: string): TopicMeta | undefined {
  return byId.get(id)
}

/** Planned topics with no file yet: shown on the map as "coming". */
export const comingTopics = plannedTopics.filter((planned) => !byId.has(planned.id))

/** Ids of every topic in the course, written or still to be written. */
export const plannedIds: ReadonlySet<string> = new Set(plannedTopics.map((planned) => planned.id))
