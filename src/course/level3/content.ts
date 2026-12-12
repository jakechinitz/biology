import type { Topic } from '../types'

/**
 * Every Level 3 topic, as one chunk. `src/course/content.ts` imports this when a Level 3 topic is opened, so the
 * app's first screens never download it. Topic files are picked up automatically; there is no list to maintain.
 */
const modules = import.meta.glob<Record<string, unknown>>(['./*.ts', '!./content.ts'], { eager: true })

const isTopic = (value: unknown): value is Topic =>
  typeof value === 'object' && value !== null && 'id' in value && 'problems' in value && 'body' in value

export const levelTopics: Topic[] = Object.values(modules).flatMap((module) => Object.values(module).filter(isTopic))
