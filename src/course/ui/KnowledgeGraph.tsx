import { useMemo } from 'react'
import type { Topic } from '@/course/types'
import type { Progress } from '@/learning/scheduler'
import { displayStatus, type DisplayStatus } from '@/learning/status'
import { navigate } from '@/shared/router'
import { layoutGraph, NODE_HEIGHT, NODE_WIDTH, shortTitle } from './graphLayout'

const FILL: Record<DisplayStatus, string> = {
  locked: 'var(--surface)',
  available: 'color-mix(in srgb, var(--status-available) 18%, var(--surface))',
  learning: 'color-mix(in srgb, var(--status-learning) 18%, var(--surface))',
  mastered: 'color-mix(in srgb, var(--status-mastered) 18%, var(--surface))',
  due: 'color-mix(in srgb, var(--status-due) 22%, var(--surface))',
}
const STROKE: Record<DisplayStatus, string> = {
  locked: 'var(--border)',
  available: 'var(--status-available)',
  learning: 'var(--status-learning)',
  mastered: 'var(--status-mastered)',
  due: 'var(--status-due)',
}

/** The course as the graph it is: each arrow runs from a topic to one that builds on it. */
export function KnowledgeGraph(props: { topics: readonly Topic[]; progress: Progress; today: string }) {
  const layout = useMemo(() => layoutGraph(props.topics), [props.topics])
  const position = new Map(layout.nodes.map((node) => [node.topic.id, node]))

  return (
    <div className="graph-wrap">
      <svg width={layout.width} height={layout.height} role="img" aria-label="Knowledge graph of the course">
        <g fill="none" stroke="var(--border)" strokeWidth={1.2}>
          {layout.nodes.flatMap((node) =>
            node.topic.prereqs.map((id) => {
              const from = position.get(id)
              if (!from) return null
              const x1 = from.x + NODE_WIDTH
              const y1 = from.y + NODE_HEIGHT / 2
              const x2 = node.x
              const y2 = node.y + NODE_HEIGHT / 2
              const bend = (x2 - x1) / 2
              return <path key={`${id}-${node.topic.id}`} d={`M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`} />
            }),
          )}
        </g>
        {layout.nodes.map((node) => {
          const status = displayStatus(node.topic, props.progress, props.today)
          return (
            <g
              key={node.topic.id}
              className="graph-node"
              transform={`translate(${node.x},${node.y})`}
              onClick={() => navigate(`course/${node.topic.id}`)}
            >
              <title>{node.topic.title}</title>
              <rect width={NODE_WIDTH} height={NODE_HEIGHT} rx={8} fill={FILL[status]} stroke={STROKE[status]} />
              <text
                x={NODE_WIDTH / 2}
                y={NODE_HEIGHT / 2 + 4}
                textAnchor="middle"
                fontSize={12}
                fill={status === 'locked' ? 'var(--text-muted)' : 'var(--text)'}
              >
                {shortTitle(node.topic.title)}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
