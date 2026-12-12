import { depths } from '@/course/graph'
import type { TopicMeta } from '@/course/types'

export interface NodePosition {
  topic: TopicMeta
  x: number
  y: number
}

export const NODE_WIDTH = 176
export const NODE_HEIGHT = 36
const COLUMN_GAP = 64
const ROW_GAP = 14

/**
 * Lays the knowledge graph out in columns by depth (a topic sits one column right of its deepest
 * prerequisite). Within a column, topics are ordered by the average height of their prerequisites,
 * which keeps most edges short and uncrossed.
 */
export function layoutGraph(
  topics: readonly TopicMeta[],
  /** Topics shown faded on the left as context: prerequisites that live in an earlier level. */
  context: readonly TopicMeta[] = [],
): { nodes: NodePosition[]; width: number; height: number } {
  const depth = depths(topics)
  // Only depths that actually occur become columns, so a topic whose prerequisites are not written yet
  // does not leave an empty column behind it.
  const used = [...new Set(topics.map((topic) => depth.get(topic.id) ?? 0))].sort((a, b) => a - b)
  const columns: TopicMeta[][] = used.map((d) => topics.filter((topic) => (depth.get(topic.id) ?? 0) === d))
  const y = new Map<string, number>()
  const nodes: NodePosition[] = []
  columns.forEach((column, index) => {
    const order = column
      .map((topic, position) => {
        const parents = topic.prereqs.map((id) => y.get(id)).filter((value): value is number => value !== undefined)
        const key = parents.length ? parents.reduce((a, b) => a + b, 0) / parents.length : position * 1000
        return { topic, key, position }
      })
      .sort((a, b) => a.key - b.key || a.position - b.position)
    order.forEach(({ topic }, row) => {
      const top = 16 + row * (NODE_HEIGHT + ROW_GAP)
      y.set(topic.id, top)
      nodes.push({ topic, x: 16 + index * (NODE_WIDTH + COLUMN_GAP), y: top })
    })
  })
  // Context topics sit in a column of their own to the left, each level with the row of whatever builds on it.
  const contextNodes: NodePosition[] = context.map((topic, index) => {
    const children = nodes.filter((node) => node.topic.prereqs.includes(topic.id)).map((node) => node.y)
    const top = children.length ? children.reduce((a, b) => a + b, 0) / children.length : 16 + index * (NODE_HEIGHT + ROW_GAP)
    return { topic, x: 16, y: top }
  })
  spread(contextNodes)
  const shift = context.length ? NODE_WIDTH + COLUMN_GAP : 0
  const all = [...contextNodes, ...nodes.map((node) => ({ ...node, x: node.x + shift }))]
  const width = 32 + shift + columns.length * NODE_WIDTH + Math.max(0, columns.length - 1) * COLUMN_GAP
  const bottom = Math.max(0, ...all.map((node) => node.y + NODE_HEIGHT))
  return { nodes: all, width, height: bottom + 16 }
}

/** Pushes nodes apart, keeping their order, so none overlap after being centred on their children. */
function spread(nodes: NodePosition[]): void {
  nodes.sort((a, b) => a.y - b.y)
  let last = -Infinity
  for (const node of nodes) {
    node.y = Math.max(node.y, last + NODE_HEIGHT + ROW_GAP)
    last = node.y
  }
}

/** A short label for a node: the title before any colon, cut to fit. */
export function shortTitle(title: string, max = 24): string {
  const head = title.split(':')[0].trim()
  return head.length <= max ? head : head.slice(0, max - 1).trimEnd() + '…'
}
