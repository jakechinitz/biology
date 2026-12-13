import { learned } from '@/learning/scheduler'
import { levels } from '@/course/levels'
import { dependents } from '@/course/graph'
import { metaById, topicMetas } from '@/course/meta'
import { plannedTopics } from '@/course/plan'
import { useTopic } from '@/course/useTopic'
import { learner, today } from '@/learning/store'
import { displayStatus, STATUS_LABEL } from '@/learning/status'
import { navigate } from '@/shared/router'
import { Button, Loading, Notice, Row } from '@/shared/ui'
import { StatusDot } from './StatusDot'
import { Sources, TopicContent } from './TopicContent'

/** A topic to read at any time. Practice starts from here or from Study. */
export default function TopicPage(props: { id: string }) {
  const topic = metaById(props.id)!
  const content = useTopic(props.id)
  const state = learner.use()
  const status = displayStatus(topic, state.topics, today())
  const level = levels.find((candidate) => candidate.number === topic.level)!
  const unit = level.units.find((candidate) => candidate.id === topic.unit)
  const missing = topic.prereqs.filter((id) => !learned(state.topics[id]))
  const leadsTo = dependents(topic.id, topicMetas)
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
        {(status === 'mastered' || status === 'pending') && <Button onClick={() => navigate(`study/review/${topic.id}`)}>Practise again</Button>}
        {entry && entry.answered > 0 && (
          <span className="muted" style={{ fontSize: '0.85rem' }}>
            {entry.right} of {entry.answered} answered right
            {entry.due ? ` · next review ${entry.due}` : ''}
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

      {content.state === 'ready' ? <TopicContent topic={content.value} /> : <Loading what="this topic" />}

      {leadsTo.length > 0 && (
        <div>
          <div className="muted" style={{ fontSize: '0.8rem', marginBottom: 4 }}>
            Leads to
          </div>
          <TopicLinks ids={leadsTo.map((next) => next.id)} />
        </div>
      )}

      {content.state === 'ready' && <Sources topic={content.value} />}
    </article>
  )
}

function TopicLinks(props: { ids: string[] }) {
  const state = learner.use()
  return (
    <div className="topic-links">
      {props.ids.map((id) => {
        const topic = metaById(id)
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
