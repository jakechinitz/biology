import { levels } from '@/course/levels'
import { metaById, topicMetas } from '@/course/meta'
import { useTopic, useTopicList } from '@/course/useTopic'
import { goToNextTask } from '@/learning/nextTask'
import { plan } from '@/learning/scheduler'
import { learner, today } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button, Card, Empty, Loading, Stack } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { LessonRun } from './LessonRun'
import { ReviewRun } from './ReviewRun'
import { TestOutRun } from './TestOutRun'
import './study.css'

export default function StudyPage(props: { path: string[] }) {
  const [mode, id] = props.path
  if ((mode === 'lesson' || mode === 'review') && id && metaById(id)) return <Run key={`${mode}-${id}`} mode={mode} id={id} />
  if (mode === 'testout' && id) {
    const unitIds = topicMetas.filter((topic) => topic.unit === id).map((topic) => topic.id)
    const unit = levels.flatMap((level) => level.units).find((candidate) => candidate.id === id)
    if (unit && unitIds.length) return <TestOut key={id} unitTitle={unit.title} ids={unitIds} />
  }
  return <TodayPlan />
}

/** A lesson or review, once its level's content has loaded. */
function Run(props: { mode: 'lesson' | 'review'; id: string }) {
  const content = useTopic(props.id)
  if (content.state !== 'ready') return <Page title={metaById(props.id)?.title ?? 'Study'}><Loading what="this topic" /></Page>
  const { value } = content
  return props.mode === 'lesson' ? <LessonRun topic={value} /> : <ReviewRun topic={value} />
}

function TestOut(props: { unitTitle: string; ids: string[] }) {
  const content = useTopicList(props.ids)
  if (content.state !== 'ready') return <Page title={props.unitTitle}><Loading what="this unit" /></Page>
  return <TestOutRun unitTitle={props.unitTitle} topics={content.value} />
}

function TodayPlan() {
  const state = learner.use()
  const tasks = plan(topicMetas, state.topics, today())
  return (
    <Page title="Study" subtitle="Reviews that are due, mixed with new lessons from the edge of what you know.">
      <Card title="Today">
        {tasks.length === 0 ? (
          <Empty>Nothing due today. Pick any topic in the Course to learn next; everything is open.</Empty>
        ) : (
          <Stack>
            <div>
              <Button variant="primary" size="large" onClick={goToNextTask}>
                Start
              </Button>
            </div>
            <Stack tight>
              {tasks.map((task) => (
                <div key={`${task.kind}-${task.topic.id}`} className="plan-item">
                  <span className="plan-item__kind">{task.kind}</span>
                  <span className="plan-item__title">{task.topic.title}</span>
                  <Button size="small" onClick={() => navigate(`study/${task.kind}/${task.topic.id}`)}>
                    Open
                  </Button>
                </div>
              ))}
            </Stack>
          </Stack>
        )}
      </Card>
    </Page>
  )
}
