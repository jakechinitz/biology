import { levels } from '@/course/levels'
import { dependents } from '@/course/graph'
import { plannedTopics } from '@/course/plan'
import { topicById, topics } from '@/course/registry'
import type { Topic } from '@/course/types'
import { learner, today } from '@/learning/store'
import { displayStatus, STATUS_LABEL } from '@/learning/status'
import { navigate } from '@/shared/router'
import { Button, Notice, Row } from '@/shared/ui'
import { StatusDot } from './StatusDot'
import { Sources, TopicContent } from './TopicContent'

/** A topic to read at any time. Practice starts from here or from Study. */
export function TopicPage(props: { topic: Topic }) {
  const { topic } = props
  const state = learner.use()
  const status = displayStatus(topic, state.topics, today())
  const level = levels.find((candidate) => candidate.number === topic.level)!
  const unit = level.units.find((candidate) => candidate.id === topic.unit)
  const missing = topic.prereqs.filter((id) => state.topics[id]?.status !== 'mastered')
  const leadsTo = dependents(topic.id, topics)
  const entry = state.topics[topic.id]

  return (
    <article className="topic-page">
      <div>
        <Button variant="ghost" size="small" onClick={() => navigate('course')}>
          ← Course
        </Button>
      </div>
      <header>
        <div className="topic-page__meta">
          <span>
            Level {level.number} · {unit?.title}
          </span>
          <span>{topic.minutes} min</span>
          <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            <StatusDot status={status} /> {STATUS_LABEL[status]}
          </span>
          {topic.confidence && topic.confidence !== 'settled' && (
            <span className={`confidence confidence--${topic.confidence}`}>
              {topic.confidence === 'mainstream' ? 'Mainstream view, still debated in places' : 'Contested'}
            </span>
          )}
        </div>
        <h1 style={{ marginTop: 6 }}>{topic.title}</h1>
      </header>

      <Row>
        {status === 'due' && <Button variant="primary" onClick={() => navigate(`study/review/${topic.id}`)}>Review now</Button>}
        {(status === 'available' || status === 'learning' || status === 'ahead') && (
          <Button variant="primary" onClick={() => navigate(`study/lesson/${topic.id}`)}>
            {status === 'learning' ? 'Continue lesson' : 'Start lesson'}
          </Button>
        )}
        {status === 'mastered' && <Button onClick={() => navigate(`study/review/${topic.id}`)}>Practise again</Button>}
        {entry && entry.answered > 0 && (
          <span className="muted" style={{ fontSize: '0.85rem' }}>
            {entry.right} of {entry.answered} answered right
            {entry.due && entry.status === 'mastered' ? ` · next review ${entry.due}` : ''}
          </span>
        )}
      </Row>

      {missing.length > 0 && (
        <Notice>
          Builds on {missing.length === 1 ? 'a topic' : `${missing.length} topics`} you have not done yet (listed below).
          Jump in anyway if you like; if it feels steep, those are the ones to look at.
        </Notice>
      )}

      {topic.prereqs.length > 0 && (
        <div>
          <div className="muted" style={{ fontSize: '0.8rem', marginBottom: 4 }}>
            Builds on
          </div>
          <TopicLinks ids={topic.prereqs} />
        </div>
      )}

      <TopicContent topic={topic} />

      {leadsTo.length > 0 && (
        <div>
          <div className="muted" style={{ fontSize: '0.8rem', marginBottom: 4 }}>
            Leads to
          </div>
          <TopicLinks ids={leadsTo.map((next) => next.id)} />
        </div>
      )}

      <Sources topic={topic} />
    </article>
  )
}

function TopicLinks(props: { ids: string[] }) {
  const state = learner.use()
  return (
    <div className="topic-links">
      {props.ids.map((id) => {
        const topic = topicById(id)
        if (!topic) {
          const planned = plannedTopics.find((candidate) => candidate.id === id)
          return (
            <span key={id} className="topic-link topic-link--coming">
              {planned?.title ?? id} (coming)
            </span>
          )
        }
        return (
          <button key={id} type="button" className="topic-link" onClick={() => navigate(`course/${id}`)}>
            <StatusDot status={displayStatus(topic, state.topics, today())} />
            {topic.title}
          </button>
        )
      })}
    </div>
  )
}
