import { lazyChunk } from '@/shared/lazy'
import type { Topic } from './types'

/**
 * The topics themselves, loaded a level at a time. The course map runs on `meta.ts`, so a learner working through
 * Level 1 never downloads Levels 2-9; opening a topic (or a lesson, review or test-out) loads its level's content,
 * and the browser then caches it for offline use.
 */
const loaders: Record<number, () => Promise<Record<string, unknown>>> = {
  0: () => import('./level0'),
  1: () => import('./level1/content'),
  2: () => import('./level2/content'),
  3: () => import('./level3/content'),
  4: () => import('./level4/content'),
  5: () => import('./level5/content'),
  6: () => import('./level6/content'),
  7: () => import('./level7/content'),
  8: () => import('./level8/content'),
  9: () => import('./level9/content'),
}

const isTopic = (value: unknown): value is Topic =>
  typeof value === 'object' && value !== null && 'id' in value && 'problems' in value && 'body' in value

const loaded = new Map<number, Promise<Map<string, Topic>>>()

/** Every topic of one level, by id. Loaded once; the same promise is returned afterwards. */
export function loadLevel(level: number): Promise<Map<string, Topic>> {
  const already = loaded.get(level)
  if (already) return already
  const loader = loaders[level]
  if (!loader) return Promise.resolve(new Map())
  const pending = lazyChunk(loader).then((module) => {
    const topics = new Map<string, Topic>()
    for (const value of Object.values(module)) {
      if (isTopic(value)) topics.set(value.id, value)
      else if (Array.isArray(value)) for (const item of value) if (isTopic(item)) topics.set(item.id, item)
    }
    return topics
  })
  loaded.set(level, pending)
  return pending
}

/** The level a topic id belongs to: ids are `l<level>-<name>`. */
export function levelOf(id: string): number {
  const match = /^l(\d)-/.exec(id)
  return match ? Number(match[1]) : 0
}

/** One topic, loading its level if needed. */
export async function loadTopic(id: string): Promise<Topic | undefined> {
  return (await loadLevel(levelOf(id))).get(id)
}

/** Several topics, loading each level once. */
export async function loadTopics(ids: readonly string[]): Promise<Topic[]> {
  const levels = [...new Set(ids.map(levelOf))]
  const maps = await Promise.all(levels.map(loadLevel))
  const byId = new Map<string, Topic>()
  for (const map of maps) for (const [id, topic] of map) byId.set(id, topic)
  return ids.flatMap((id) => {
    const topic = byId.get(id)
    return topic ? [topic] : []
  })
}

/**
 * Downloads the levels that have not been opened yet, one at a time, in the background. Opening the app no longer
 * pulls the whole course (see `meta.ts`), so without this a topic you have never opened would be missing when you
 * are offline. Called once, a few seconds after the app settles, and skipped when the browser says the connection
 * is slow or the person has asked to save data.
 */
export function prefetchCourse(levels: readonly number[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]): void {
  const connection = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (connection?.saveData) return
  if (connection?.effectiveType && /2g/.test(connection.effectiveType)) return
  const remaining = levels.filter((level) => !loaded.has(level))
  const next = () => {
    const level = remaining.shift()
    if (level === undefined || !navigator.onLine) return
    loadLevel(level)
      .then(() => setTimeout(next, 500))
      .catch(() => {})
  }
  next()
}
