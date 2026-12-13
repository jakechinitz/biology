import { useState } from 'react'
import { topicMetas } from '@/course/meta'
import { createRng, randomSeed } from '@/course/rng'
import type { Topic } from '@/course/types'
import { useTopicList } from '@/course/useTopic'
import { questionSet } from '@/learning/session'
import { navigate } from '@/shared/router'
import { Button, Loading } from '@/shared/ui'
import { Page } from '@/shared/ui/Page'
import { ProblemView } from './ProblemView'
import { cases } from './cases'

export function Assessment({ through }: { through: number }) {
  const [ids] = useState(() => {
    const rng = createRng(randomSeed())
    return cases.slice(0, through + 1).flatMap((_, level) =>
      rng.shuffle(topicMetas.filter(t => t.level === level)).slice(0, 2).map(t => t.id))
  })
  const content = useTopicList(ids)
  if (content.state !== 'ready') return <Page title="Cumulative check"><Loading what="questions" /></Page>
  return <Check topics={content.value} through={through} />
}

export function assessmentItems(topics: Topic[], through: number) {
  const rng = createRng(randomSeed())
  const pairs = cases.slice(0, through + 1).flatMap((_, level) =>
    topics.filter(t => t.level === level).slice(0, 2).map((topic, i) => {
      const q = questionSet(topic, 'testout').find(q => (q.problem.kind === 'numeric') === (i === 0))!
      return { topic, problem: { ...q.problem, hint: undefined }, seed: q.seed }
    }))
  return [...rng.shuffle(pairs), { topic: null, problem: cases[through], seed: randomSeed() }]
}

function Check({ topics, through }: { topics: Topic[]; through: number }) {
  const [items] = useState(() => assessmentItems(topics, through))
  const [answers, setAnswers] = useState<boolean[]>([])
  const current = items[answers.length]
  return <div className="run">
    <div><Button size="small" onClick={() => navigate('study')}>← Study</Button></div>
    <h1>Cumulative check through Level {through}</h1>
    {current ? <>
      <p>Question {answers.length + 1} of {items.length} · {current.topic ? 'Mixed practice' : 'Interpret the evidence'}</p>
      <ProblemView key={answers.length} problem={current.problem} seed={current.seed}
        onDone={right => setAnswers([...answers, right])} />
    </> : <>
      <h2>{answers.filter(Boolean).length} of {answers.length} correct</h2>
      <p>Written answers count toward this practice score, including any you marked yourself. Revisit missed topics and try again on another day.</p>
      {items.map(({ topic, problem }, i) => !answers[i] && <div key={i}>
        {topic ? <Button onClick={() => navigate('course/' + topic.id)}>Revisit {topic.title}</Button>
          : <p>Review the case. {problem.kind === 'explain' && problem.rubric.join(' · ')}</p>}
      </div>)}
    </>}
  </div>
}
