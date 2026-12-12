import type { Topic, TopicMeta } from './types'

/** The metadata of one topic: everything the course map and the scheduler need, none of the content. */
export function metaOf(topic: Topic): TopicMeta {
  return {
    id: topic.id,
    level: topic.level,
    unit: topic.unit,
    title: topic.title,
    summary: topic.summary,
    prereqs: topic.prereqs,
    minutes: topic.minutes,
    ...(topic.confidence ? { confidence: topic.confidence } : {}),
  }
}

/** The text of `meta.gen.ts` for these topics. Used by `npm run gen:meta` and by the test that keeps it in step. */
export function metaFile(topics: readonly Topic[]): string {
  const header = `// Generated from the topic files by \`npm run gen:meta\`. Do not edit by hand.
import type { TopicMeta } from './types'

/** Every written topic's metadata, in course order, with none of its content. */
export const topicMetas: TopicMeta[] = `
  return `${header}${JSON.stringify(topics.map(metaOf), null, 2)}\n`
}
