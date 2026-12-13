import { learned } from '@/learning/scheduler'
import { Suspense, useState } from 'react'
import { levels } from '@/course/levels'
import { comingTopics as coming, metaById, topicMetas } from '@/course/meta'
import { learner, today } from '@/learning/store'
import { displayStatus, STATUS_LABEL, type DisplayStatus } from '@/learning/status'
import { navigate } from '@/shared/router'
import { Button, Progress, Tabs } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { lazyWithReload } from '@/shared/lazy'
import { Loading } from '@/shared/ui'
import { KnowledgeGraph } from './KnowledgeGraph'
import { StatusDot } from './StatusDot'

// The topic page brings the markdown renderer and KaTeX with it, so the course map does not load it until a topic
// is opened.
const TopicPage = lazyWithReload(() => import('./TopicPage'))
import './course.css'

export default function CoursePage(props: { path: string[] }) {
  const [topicId] = props.path
  if (topicId && metaById(topicId))
    return (
      <Suspense fallback={<Loading what="this topic" />}>
        <TopicPage key={topicId} id={topicId} />
      </Suspense>
    )
  return <CourseMap />
}

function CourseMap() {
  const state = learner.use()
  const day = today()
  const [view, setView] = useState<'list' | 'graph'>('list')

  return (
    <Page
      title="Course"
      subtitle="Ten levels from the physics of molecules to brains and medicine. Every topic lists what it builds on."
      actions={<Tabs value={view} tabs={[{ value: 'list', label: 'List' }, { value: 'graph', label: 'Graph' }]} onChange={setView} />}
    >
      <div className="legend" style={{ marginBottom: 18 }}>
        {(['available', 'learning', 'pending', 'mastered', 'due', 'ahead'] as DisplayStatus[]).map((status) => (
          <span key={status}>
            <StatusDot status={status} /> {STATUS_LABEL[status]}
          </span>
        ))}
      </div>

      {view === 'graph' ? (
        <KnowledgeGraph topics={topicMetas} progress={state.topics} today={day} />
      ) : (
        levels.map((level) => {
          const levelTopics = topicMetas.filter((topic) => topic.level === level.number)
          const comingTopics = coming.filter((planned) => planned.level === level.number)
          const mastered = levelTopics.filter((topic) => state.topics[topic.id]?.status === 'mastered').length
          return (
            <section key={level.number} className={levelTopics.length ? 'course-level' : 'course-level course-level--coming'}>
              <div className="course-level__head">
                <div>
                  <div className="course-level__title">
                    <span className="course-level__num">Level {level.number}</span>
                    {level.title}
                  </div>
                  <p className="muted">{level.summary}</p>
                </div>
                {levelTopics.length > 0 ? (
                  <div style={{ minWidth: 160 }}>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>
                      {mastered} of {levelTopics.length} mastered
                    </div>
                    <Progress fraction={mastered / levelTopics.length} />
                  </div>
                ) : (
                  <span className="muted">Coming</span>
                )}
              </div>
              {level.units.map((unit) => {
                const unitTopics = levelTopics.filter((topic) => topic.unit === unit.id)
                const unitComing = comingTopics.filter((planned) => planned.unit === unit.id)
                if (unitTopics.length + unitComing.length === 0) return null
                const unknown = unitTopics.filter((topic) => !learned(state.topics[topic.id]))
                return (
                  <div key={unit.id}>
                    <div className="course-unit">
                      <h3>{unit.title}</h3>
                      {unknown.length > 0 && unitTopics.length > 0 && (
                        <Button size="small" variant="ghost" onClick={() => navigate(`study/testout/${unit.id}`)}>
                          Test out
                        </Button>
                      )}
                    </div>
                    {unitTopics.map((topic) => {
                      const status = displayStatus(topic, state.topics, day)
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          className={`topic-row topic-row--${status}`}
                          onClick={() => navigate(`course/${topic.id}`)}
                        >
                          <StatusDot status={status} />
                          <span className="topic-row__text">
                            <span className="topic-row__title">{topic.title}</span>
                            <br />
                            <span className="topic-row__summary">{topic.summary}</span>
                          </span>
                          <span className="topic-row__meta">{topic.minutes} min</span>
                        </button>
                      )
                    })}
                    {unitComing.map((planned) => (
                      <div key={planned.id} className="topic-row topic-row--coming">
                        <span className="status-dot status-dot--coming" />
                        <span className="topic-row__text">
                          <span className="topic-row__title">{planned.title}</span>
                        </span>
                        <span className="topic-row__meta">coming</span>
                      </div>
                    ))}
                  </div>
                )
              })}
            </section>
          )
        })
      )}
    </Page>
  )
}
