import type { Level, TopicMeta } from './types'

/**
 * Checks that the course is a valid knowledge graph: unique ids, every
 * prerequisite exists (written, or planned and still to be written), every unit exists, no cycles. Returns a list
 * of problems (empty when valid); the course test fails on any.
 */
export function validateCourse(topics: readonly TopicMeta[], levels: readonly Level[], planned: ReadonlySet<string> = new Set()): string[] {
  const errors: string[] = []
  const ids = new Set<string>()
  for (const topic of topics) {
    if (ids.has(topic.id)) errors.push(`Duplicate topic id ${topic.id}`)
    ids.add(topic.id)
  }
  for (const topic of topics) {
    for (const prereq of topic.prereqs) {
      if (!ids.has(prereq) && !planned.has(prereq)) errors.push(`${topic.id} needs unknown topic ${prereq}`)
    }
    const level = levels.find((candidate) => candidate.number === topic.level)
    if (!level) errors.push(`${topic.id} is in unknown level ${topic.level}`)
    else if (!level.units.some((unit) => unit.id === topic.unit)) errors.push(`${topic.id} is in unknown unit ${topic.unit}`)
  }
  try {
    topologicalOrder(topics)
  } catch (error) {
    errors.push((error as Error).message)
  }
  return errors
}

/** Topics ordered so every prerequisite comes before the topics that need it; ties keep course order. */
export function topologicalOrder<T extends TopicMeta>(topics: readonly T[]): T[] {
  const byId = new Map(topics.map((topic) => [topic.id, topic]))
  const done = new Set<string>()
  const visiting = new Set<string>()
  const order: T[] = []
  const visit = (topic: T, path: string[]) => {
    if (done.has(topic.id)) return
    if (visiting.has(topic.id)) throw new Error(`Prerequisite cycle: ${[...path, topic.id].join(' → ')}`)
    visiting.add(topic.id)
    for (const prereq of topic.prereqs) {
      const next = byId.get(prereq)
      if (next) visit(next, [...path, topic.id])
    }
    visiting.delete(topic.id)
    done.add(topic.id)
    order.push(topic)
  }
  topics.forEach((topic) => visit(topic, []))
  return order
}

/**
 * Every topic `id` depends on, with its distance: direct prerequisites are 1,
 * theirs are 2, and so on. Where two paths reach a topic, the shorter wins.
 */
export function ancestors(id: string, topics: readonly TopicMeta[]): Map<string, number> {
  const byId = new Map(topics.map((topic) => [topic.id, topic]))
  const distance = new Map<string, number>()
  let frontier = [id]
  for (let depth = 1; frontier.length > 0; depth++) {
    const next: string[] = []
    for (const current of frontier) {
      for (const prereq of byId.get(current)?.prereqs ?? []) {
        if (!distance.has(prereq)) {
          distance.set(prereq, depth)
          next.push(prereq)
        }
      }
    }
    frontier = next
  }
  return distance
}

/** Topics that list `id` as a direct prerequisite. */
export function dependents<T extends TopicMeta>(id: string, topics: readonly T[]): T[] {
  return topics.filter((topic) => topic.prereqs.includes(id))
}

/** Longest chain of prerequisites under each topic: 0 for a topic with none. Used to lay out the map. */
export function depths(topics: readonly TopicMeta[]): Map<string, number> {
  const depth = new Map<string, number>()
  for (const topic of topologicalOrder(topics)) {
    depth.set(topic.id, topic.prereqs.reduce((deepest, prereq) => Math.max(deepest, (depth.get(prereq) ?? 0) + 1), 0))
  }
  return depth
}
