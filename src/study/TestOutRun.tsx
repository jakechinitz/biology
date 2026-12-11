import { useMemo, useState } from 'react'
import type { Topic } from '@/course/types'
import { testOutSet } from '@/learning/session'
import { finishTestOut } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button, Notice } from '@/shared/ui'
import { Pips } from './LessonRun'
import { ProblemView } from './ProblemView'

/**
 * One problem per topic in a unit. Topics answered right are marked as known (and come back for a
 * check within days); the rest stay to be learned. A quick way to skip what you already know.
 */
export function TestOutRun(props: { unitTitle: string; topics: Topic[] }) {
  const set = useMemo(() => testOutSet(props.topics), [props.topics])
  const [results, setResults] = useState<boolean[]>([])
  const done = results.length >= set.length

  const answered = (correct: boolean) => {
    const next = [...results, correct]
    setResults(next)
    if (next.length >= set.length) {
      finishTestOut(
        set.filter((_, i) => next[i]).map((item) => item.topic.id),
        next.length,
      )
    }
  }

  return (
    <div className="run">
      <div className="run__bar">
        <Button variant="ghost" size="small" onClick={() => navigate('course')}>
          ← Course
        </Button>
        <span className="muted">Test out · one problem per topic</span>
      </div>
      <h1>{props.unitTitle}</h1>
      {!done ? (
        <>
          <Notice>
            Topic {results.length + 1} of {set.length}: {set[results.length].topic.title}. Skip what you know; anything
            you miss stays in your plan.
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
            {results.filter(Boolean).length} of {set.length} known
          </div>
          <p className="muted">Known topics are checked again within a few days. The rest are waiting in Study.</p>
          <Button variant="primary" onClick={() => navigate('study')}>
            Go to Study
          </Button>
        </div>
      )}
    </div>
  )
}
