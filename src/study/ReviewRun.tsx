import { useMemo, useState } from 'react'
import type { Topic } from '@/course/types'
import { REVIEW_LENGTH, REVIEW_PASS, reviewPassed, reviewSet } from '@/learning/session'
import { finishReview } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button } from '@/shared/ui'
import { Pips } from './LessonRun'
import { ProblemView } from './ProblemView'
import { goToNextTask } from '@/learning/nextTask'

/** A review: three problems, two right passes. */
export function ReviewRun(props: { topic: Topic }) {
  const { topic } = props
  const set = useMemo(() => reviewSet(topic), [topic])
  const [results, setResults] = useState<boolean[]>([])
  const done = results.length >= REVIEW_LENGTH
  const right = results.filter(Boolean).length

  const answered = (correct: boolean) => {
    const next = [...results, correct]
    setResults(next)
    if (next.length >= REVIEW_LENGTH) {
      const nextRight = next.filter(Boolean).length
      finishReview(topic.id, { answered: next.length, right: nextRight, passed: reviewPassed(nextRight) }, topic.minutes)
    }
  }

  return (
    <div className="run">
      <div className="run__bar">
        <Button variant="ghost" size="small" onClick={() => navigate('study')}>
          ← Study
        </Button>
        <span className="muted">
          Review · {REVIEW_PASS} of {REVIEW_LENGTH} to pass
        </span>
      </div>
      <h1>{topic.title}</h1>
      <div className="run__score">
        <span>
          Progress <Pips count={results.length} of={REVIEW_LENGTH} tone="right" />
        </span>
        <Button variant="ghost" size="small" onClick={() => navigate(`course/${topic.id}`)}>
          Reread the topic
        </Button>
      </div>
      {!done ? (
        <ProblemView key={results.length} problem={set[results.length].problem} seed={set[results.length].seed} onDone={answered} />
      ) : (
        <div className="result">
          <div className="result__title">{reviewPassed(right) ? 'Still solid' : 'Slipping'}</div>
          <p className="muted">
            {right} of {REVIEW_LENGTH} right.{' '}
            {reviewPassed(right)
              ? 'The next review moves further out.'
              : 'It comes back tomorrow, and the topics it builds on come forward too.'}
          </p>
          <Button variant="primary" onClick={goToNextTask}>
            Next
          </Button>
        </div>
      )}
    </div>
  )
}
