import { learned } from '@/learning/scheduler'
import { useState } from 'react'
import type { Topic } from '@/course/types'
import { questionSet, score } from '@/learning/session'
import { finishTestOut, learner } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button, Notice } from '@/shared/ui'
import { Pips } from './LessonRun'
import { ProblemView } from './ProblemView'

export function TestOutRun(props: { unitTitle: string; topics: Topic[] }) {
  const [groups] = useState(() => props.topics.filter(t => !learned(learner.get().topics[t.id])).map(topic => ({
    topic, questions: questionSet(topic, 'testout', learner.get().topics[topic.id]),
  })))
  const set = groups.flatMap(({ topic, questions }) => questions.map(asked => ({ topic, asked })))
  const grades = (answers: boolean[]) => groups.map(({ questions }, i) =>
    score('testout', questions, answers.slice(i * 2, i * 2 + 2)))
  const [results, setResults] = useState<boolean[]>([])
  const done = results.length >= set.length

  const answered = (correct: boolean) => {
    const next = [...results, correct]
    setResults(next)
    if (next.length >= set.length) {
      finishTestOut(Object.fromEntries(grades(next).map((grade, i) => [groups[i].topic.id, grade])))
    }
  }

  return (
    <div className="run">
      <div className="run__bar">
        <Button variant="ghost" size="small" onClick={() => navigate('course')}>
          ← Course
        </Button>
        <span className="muted">Test out · two questions per topic</span>
      </div>
      <h1>{props.unitTitle}</h1>
      {!done ? (
        <>
          <Notice>
            Question {results.length + 1} of {set.length} · {set[results.length].topic.title}.
            Get both questions right to skip this lesson.
          </Notice>
          <div className="run__score">
            <Pips count={results.length} of={set.length} tone="right" />
          </div>
          <ProblemView
            key={results.length}
            problem={set[results.length].asked.problem}
            seed={set[results.length].asked.seed}
            onDone={answered}
          />
        </>
      ) : (
        <div className="result">
          <div className="result__title">
            {grades(results).filter(g => g.passed).length} of {groups.length} passed
          </div>
          <p className="muted">New passes return tomorrow for a direct review. Existing review dates stay unchanged.</p>
          <Button variant="primary" onClick={() => navigate('study')}>
            Go to Study
          </Button>
        </div>
      )}
    </div>
  )
}
