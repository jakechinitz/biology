import { Assessment } from './Assessment'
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
  if (mode === 'exam' && levels.some(l => String(l.number) === id))
    return <Assessment key={id} through={Number(id)} />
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
      <Card title="Cumulative checks">
        <Stack>
          <p>Try these without notes. Each level contributes a calculation and a reasoning question. Finish with a case about unfamiliar evidence. You get immediate feedback. Scores are for practice and leave review dates unchanged.</p>
          {levels.map(l => <div className="plan-item" key={l.number}>
            <span className="plan-item__kind">{l.number === 0 ? 'Level 0' : 'Levels 0–' + l.number}</span>
            <span className="plan-item__title">{l.title}</span>
            <Button size="small" onClick={() => navigate('study/exam/' + l.number)}>Start · {3 + 2 * l.number}</Button>
          </div>)}
        </Stack>
      </Card>
      <Card title="Independent project · audit a research claim">
        <Stack>
          <p>After Level 8, choose a published paper with a figure you have never seen. Cover its caption. Write down the axes, units, sample sizes and comparison groups. Calculate one difference and sketch what you would expect if the authors’ explanation were wrong.</p>
          <p>Then read the caption and methods. Check whether each dot represents a person, a sample or a repeated measurement. Write a one-page critique with the citation, your calculation, an alternative explanation and one result that would change your mind.</p>
          <p>After Level 9, repeat with a randomised trial and its public registration. Compare the planned primary outcome and timing with the published result. Report absolute effects, uncertainty, harms and missing outcomes. Explain which patients the conclusion applies to.</p>
          <details><summary>How to assess your work</summary>
            <p>Give one point each for traceable sources, correct denominators and units, a reproducible calculation, a credible competing explanation and a conclusion limited by uncertainty. Ask a second reader to reproduce the calculation. Revise any missing item, then repeat on a different paper a week later.</p>
          </details>
        </Stack>
      </Card>
    </Page>
  )
}
