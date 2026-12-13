import { Markdown } from '@/shared/markdown/Markdown'
import { useState } from 'react'
import type { Problem, Topic } from '@/course/types'
import { TopicContent, Sources } from '@/course/ui/TopicContent'
import { questionSet, requirements, score } from '@/learning/session'
import { finishLesson, finishReview, learner, today } from '@/learning/store'
import { goToNextTask } from '@/learning/nextTask'
import { navigate } from '@/shared/router'
import { Button } from '@/shared/ui'
import { ProblemView } from './ProblemView'
import '@/course/ui/course.css'

export function LessonRun({ topic, review = false }: { topic: Topic; review?: boolean }) {
  const mode = review ? 'review' : 'lesson'
  const { length, pass } = requirements[mode]
  const [reading, setReading] = useState(!review)
  const makeSet = () => questionSet(topic, mode, learner.get().topics[topic.id])
  const [set, setQuestions] = useState(makeSet)
  const [results, setResults] = useState<boolean[]>([])
  const [summary, setSummary] = useState('')
  const current = set[results.length]
  const outcome = score(mode, set, results)
  const written = set.some(q => q.problem.kind === 'explain')
  const answered = (correct: boolean) => {
    const next = [...results, correct]
    setResults(next)
    if (next.length < set.length) return
    const final = score(mode, set, next)
    const previous = learner.get().topics[topic.id]
    const scheduled = previous?.due && previous.due <= today()
    if (review) finishReview(topic.id, final, topic.minutes)
    else finishLesson(topic.id, final, topic.minutes)
    const saved = learner.get().topics[topic.id]
    const label = review && !scheduled ? 'Extra practice' : final.passed
      ? review ? 'Mastered' : 'Lesson passed' : 'Keep practising'
    setSummary(label + (saved.due ? ' · Next review ' + saved.due : ''))
  }
  return (
    <div className="run">
      <div className="run__bar">
        <Button variant="ghost" size="small" onClick={() => navigate('study')}>← Study</Button>
        <span className="muted">{review ? 'Review' : 'Lesson'}</span>
      </div>
      <h1>{topic.title}</h1>
      <p className="muted">Get {pass} of {length} right, including a calculation and {written ? 'the written explanation' : 'a conceptual question'}.</p>
      {reading ? (
        <>
          <TopicContent topic={topic} />
          <Sources topic={topic} />
          <div><Button variant="primary" onClick={() => setReading(false)}>Practise</Button></div>
        </>
      ) : current ? (
        <>
          <div className="run__score">
            <span>Question {results.length + 1} of {length} · {outcome.right} correct</span>
            {!review && <Button variant="ghost" size="small" onClick={() => setReading(true)}>Reread</Button>}
          </div>
          <ProblemView key={results.length} problem={current.problem} seed={current.seed} onDone={answered} />
        </>
      ) : (
        <div className="result">
          <div className="result__title">{summary}</div>
          <p>{outcome.right} of {length} correct. {outcome.passed
            ? 'Only a scheduled review can confirm mastery.'
            : 'Check the missed questions below, then try again.'}</p>
          {set.map((q, i) => !results[i] && <Miss key={i} question={q.problem} />)}
          <Button variant="primary" onClick={goToNextTask}>Next</Button>
          {!outcome.passed && <Button onClick={() => {
            setQuestions(makeSet())
            setResults([])
            setReading(true)
          }}>Reread and retry</Button>}
        </div>
      )}
    </div>
  )
}

function Miss({ question }: { question: Problem }) {
  return <details>
    <summary>Revisit {question.kind === 'numeric' ? 'calculation' : 'reasoning'}</summary>
    <Markdown>{question.prompt}</Markdown>
    <Markdown>{question.kind === 'explain' ? question.modelAnswer : question.solution}</Markdown>
  </details>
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
