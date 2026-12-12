import { useMemo, useState } from 'react'
import { Sources, TopicContent } from '@/course/ui/TopicContent'
import type { Topic } from '@/course/types'
import { ask, LESSON_MISSES, LESSON_TARGET, lessonOrder, lessonState, type Asked } from '@/learning/session'
import { finishLesson } from '@/learning/store'
import { navigate } from '@/shared/router'
import { Button } from '@/shared/ui'
import { ProblemView } from './ProblemView'
import { goToNextTask } from '@/learning/nextTask'
import '@/course/ui/course.css'

/** A lesson: read the explanation, then practise until 3 right (mastered) or 3 wrong (read again later). */
export function LessonRun(props: { topic: Topic }) {
  const { topic } = props
  const [stage, setStage] = useState<'read' | 'practise' | 'done'>('read')
  const order = useMemo(() => lessonOrder(topic), [topic])
  const [index, setIndex] = useState(0)
  const [current, setCurrent] = useState<Asked>(() => ask(order[0]))
  const [results, setResults] = useState<boolean[]>([])

  const right = results.filter(Boolean).length
  const wrong = results.length - right
  const state = lessonState(right, wrong)

  const answered = (correct: boolean) => {
    const next = [...results, correct]
    setResults(next)
    const nextRight = next.filter(Boolean).length
    const outcome = lessonState(nextRight, next.length - nextRight)
    if (outcome !== 'practising') {
      finishLesson(topic.id, { answered: next.length, right: nextRight, passed: outcome === 'passed' }, topic.minutes)
      setStage('done')
      return
    }
    const nextIndex = index + 1
    setIndex(nextIndex)
    setCurrent(ask(order[nextIndex % order.length]))
  }

  return (
    <div className="run">
      <div className="run__bar">
        <Button variant="ghost" size="small" onClick={() => navigate('study')}>
          ← Study
        </Button>
        <span className="muted">Lesson · {topic.minutes} min</span>
      </div>
      <h1>{topic.title}</h1>

      {stage === 'read' && (
        <>
          <TopicContent topic={topic} />
          <Sources topic={topic} />
          <div>
            <Button variant="primary" size="large" onClick={() => setStage('practise')}>
              Practise
            </Button>
          </div>
        </>
      )}

      {stage === 'practise' && (
        <>
          <div className="run__score">
            <span>
              Right <Pips count={right} of={LESSON_TARGET} tone="right" />
            </span>
            <span>
              Misses <Pips count={wrong} of={LESSON_MISSES} tone="wrong" />
            </span>
            <Button variant="ghost" size="small" onClick={() => setStage('read')}>
              Reread
            </Button>
          </div>
          <ProblemView key={`${index}-${current.seed}`} problem={current.problem} seed={current.seed} onDone={answered} />
        </>
      )}

      {stage === 'done' && (
        <div className="result">
          <div className="result__title">{state === 'passed' ? 'Mastered' : 'Not yet'}</div>
          <p className="muted">
            {state === 'passed'
              ? 'It will come back for a quick review tomorrow, then at longer and longer gaps.'
              : 'Three misses. Reread the explanation and the worked example, then try the lesson again; it stays in your plan.'}
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <Button variant="primary" onClick={goToNextTask}>
              Next
            </Button>
            {state !== 'passed' && (
              <Button
                onClick={() => {
                  setResults([])
                  setIndex(0)
                  setCurrent(ask(order[0]))
                  setStage('read')
                }}
              >
                Reread and retry
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export function Pips(props: { count: number; of: number; tone: 'right' | 'wrong' }) {
  return (
    <span className="pips">
      {Array.from({ length: props.of }, (_, i) => (
        <span key={i} className={i < props.count ? `pip pip--${props.tone}` : 'pip'} />
      ))}
    </span>
  )
}
