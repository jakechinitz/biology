import { readingGuides } from './readingGuides'
import { Suspense } from 'react'
import type { Block, Topic } from '@/course/types'
import { mediaForTopic } from '@/media/catalog'
import { MediaById, MediaCard } from '@/media/MediaCard'
import { Markdown } from '@/shared/markdown/Markdown'
import { SimById } from '@/sims/registry'
import { CheckDiagram } from './CheckDiagram'
import './course.css'

const CALLOUT_LABEL = { key: 'Key idea', number: 'Number to know', caution: 'Common mistake' }

/** The explanation part of a topic: why, body blocks, worked example. Shared by the topic page and lessons. */
export function TopicContent(props: { topic: Topic; showWorked?: boolean }) {
  const { topic } = props
  const guide = readingGuides[topic.id]
  return (
    <>
      <div className="topic-page__why">
        <Markdown>{topic.why}</Markdown>
      </div>
      {guide && <aside className="worked">
        <strong>First pass</strong>
        <p>{guide[0]}</p>
        <details key={topic.id}><summary>Check your reasoning</summary><p>{guide[1]}</p></details>
      </aside>}
      {topic.body.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
      {props.showWorked !== false && (
        <section className="worked">
          <h3>Worked example</h3>
          <Markdown>{topic.worked.problem}</Markdown>
          <ol>
            {topic.worked.steps.map((step, i) => (
              <li key={i}>
                <Markdown inline>{step}</Markdown>
              </li>
            ))}
          </ol>
          <div>
            <strong>Answer. </strong>
            <Markdown inline>{topic.worked.answer}</Markdown>
          </div>
        </section>
      )}
      <TopicMedia topic={topic} />
    </>
  )
}

/** Clips the topic lists, then any catalog clip tagged with the topic, minus those already shown in the body. */
function TopicMedia(props: { topic: Topic }) {
  const { topic } = props
  const inBody = new Set(topic.body.flatMap((block) => (block.kind === 'media' ? [block.id] : [])))
  const listed = (topic.media ?? []).filter((id) => !inBody.has(id))
  const tagged = mediaForTopic(topic.id).filter((media) => !inBody.has(media.id) && !listed.includes(media.id))
  if (listed.length + tagged.length === 0) return null
  return (
    <section className="topic-media">
      <h3>Watch</h3>
      {listed.map((id) => (
        <MediaById key={id} id={id} />
      ))}
      {tagged.map((media) => (
        <MediaCard key={media.id} media={media} />
      ))}
    </section>
  )
}

function BlockView(props: { block: Block }) {
  const { block } = props
  switch (block.kind) {
    case 'text':
      return <Markdown>{block.md}</Markdown>
    case 'check':
      return (
        <section className="reading-check">
          <h3>Pause and predict</h3>
          <Markdown>{block.prompt}</Markdown>
          {block.figure && <CheckDiagram figure={block.figure} />}
          <details>
            <summary>Check your reasoning</summary>
            <Markdown>{block.explanation}</Markdown>
          </details>
        </section>
      )
    case 'callout':
      return (
        <div className={`callout callout--${block.tone}`}>
          <div className="callout__label">{CALLOUT_LABEL[block.tone]}</div>
          <Markdown>{block.md}</Markdown>
        </div>
      )
    case 'sim':
      return (
        <Suspense fallback={<p className="muted">Loading simulation…</p>}>
          <SimById id={block.sim} caption={block.caption} />
        </Suspense>
      )
    case 'media':
      return <MediaById id={block.id} caption={block.caption} />
  }
}

export function Sources(props: { topic: Topic }) {
  return (
    <section className="sources">
      <strong>Sources</strong>
      <ul>
        {props.topic.sources.map((source, i) => (
          <li key={i}>
            {source.url ? (
              <a href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            ) : (
              source.title
            )}
            {source.detail && <span>. {source.detail}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
