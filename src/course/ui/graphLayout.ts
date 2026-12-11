import { depths } from '@/course/graph'
import type { Topic } from '@/course/types'

export interface NodePosition {
  topic: Topic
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
export function layoutGraph(topics: readonly Topic[]): { nodes: NodePosition[]; width: number; height: number } {
  const depth = depths(topics)
  // Only depths that actually occur become columns, so a topic whose prerequisites are not written yet
  // does not leave an empty column behind it.
  const used = [...new Set(topics.map((topic) => depth.get(topic.id) ?? 0))].sort((a, b) => a - b)
  const columns: Topic[][] = used.map((d) => topics.filter((topic) => (depth.get(topic.id) ?? 0) === d))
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
  const width = 32 + columns.length * NODE_WIDTH + Math.max(0, columns.length - 1) * COLUMN_GAP
  const tallest = Math.max(0, ...columns.map((column) => column.length))
  const height = 32 + tallest * NODE_HEIGHT + Math.max(0, tallest - 1) * ROW_GAP
  return { nodes, width, height }
}

/** A short label for a node: the title before any colon, cut to fit. */
export function shortTitle(title: string, max = 24): string {
  const head = title.split(':')[0].trim()
  return head.length <= max ? head : head.slice(0, max - 1).trimEnd() + '…'
}
