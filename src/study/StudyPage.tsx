import { levels } from '@/course/levels'
import { topicById, topics } from '@/course/registry'
import { plan } from '@/learning/scheduler'
import { learner, today } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button, Card, Empty, Stack } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { LessonRun } from './LessonRun'
import { ReviewRun } from './ReviewRun'
import { TestOutRun } from './TestOutRun'
import './study.css'

export default function StudyPage(props: { path: string[] }) {
  const [mode, id] = props.path
  if (mode === 'lesson' || mode === 'review') {
    const topic = id ? topicById(id) : undefined
    if (topic) return mode === 'lesson' ? <LessonRun key={topic.id} topic={topic} /> : <ReviewRun key={topic.id} topic={topic} />
  }
  if (mode === 'testout' && id) {
    const unitTopics = topics.filter((topic) => topic.unit === id)
    const unit = levels.flatMap((level) => level.units).find((candidate) => candidate.id === id)
    if (unit && unitTopics.length) return <TestOutRun key={id} unitTitle={unit.title} topics={unitTopics} />
  }
  return <TodayPlan />
}

/** Goes to the next task in today's plan, or back to the plan when there is none. */
export function goToNextTask() {
  const [next] = plan(topics, learner.get().topics, today())
  navigate(next ? `study/${next.kind}/${next.topic.id}` : 'study')
}

function TodayPlan() {
  const state = learner.use()
  const tasks = plan(topics, state.topics, today())
  return (
    <Page title="Study" subtitle="Reviews that are due, mixed with new lessons from the edge of what you know.">
      <Card title="Today">
        {tasks.length === 0 ? (
          <Empty>Nothing due and nothing new unlocked. Come back tomorrow, or read ahead in the Course.</Empty>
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
