import { useMemo, useState } from 'react'
import { fmt, isCloseEnough, parseNumber } from '@/course/answers'
import { createRng } from '@/course/rng'
import type { ChoiceProblem, ExplainProblem, NumericProblem, OrderProblem, Problem } from '@/course/types'
import type { Verdict } from '@/assistant/grade'
import { assistantSettings, isAssistantReady } from '@/assistant/settings'
import { Markdown } from '@/shared/markdown/Markdown'
import { Button, Notice, Row, Stack } from '@/shared/ui'
import './study.css'

/**
 * One problem: the learner answers, sees whether it was right, reads the solution, and
 * continues. `onDone(correct)` fires when they press Continue.
 */
export function ProblemView(props: { problem: Problem; seed: number; onDone: (correct: boolean) => void }) {
  const [result, setResult] = useState<boolean | null>(null)
  const [showHint, setShowHint] = useState(false)
  const { problem } = props

  return (
    <div className="problem">
      <Markdown>{problem.prompt}</Markdown>
      {problem.hint && result === null && (
        <div>
          {showHint ? (
            <div className="problem__hint">
              <Markdown>{problem.hint}</Markdown>
            </div>
          ) : (
            <Button variant="ghost" size="small" onClick={() => setShowHint(true)}>
              Show a hint
            </Button>
          )}
        </div>
      )}
      {problem.kind === 'numeric' && <NumericInput problem={problem} answered={result !== null} onAnswer={setResult} />}
      {problem.kind === 'choice' && <ChoiceInput problem={problem} seed={props.seed} answered={result !== null} onAnswer={setResult} />}
      {problem.kind === 'order' && <OrderInput problem={problem} seed={props.seed} answered={result !== null} onAnswer={setResult} />}
      {problem.kind === 'explain' && <ExplainInput problem={problem} answered={result !== null} onAnswer={setResult} />}

      {result !== null && (
        <Stack tight>
          <div className={result ? 'problem__verdict problem__verdict--right' : 'problem__verdict problem__verdict--wrong'}>
            {result ? 'Right.' : 'Not quite.'}
          </div>
          {problem.kind === 'numeric' && !result && (
            <div>
              The answer is <Markdown inline>{`$${fmt(problem.answer, 3)}$${problem.unit ? ` ${problem.unit}` : ''}`}</Markdown>.
            </div>
          )}
          <div className="problem__solution">
            <Markdown>{problem.solution}</Markdown>
          </div>
          <div>
            <Button variant="primary" onClick={() => props.onDone(result)} autoFocus>
              Continue
            </Button>
          </div>
        </Stack>
      )}
    </div>
  )
}

function NumericInput(props: { problem: NumericProblem; answered: boolean; onAnswer: (correct: boolean) => void }) {
  const [text, setText] = useState('')
  const value = parseNumber(text)
  const submit = () => {
    if (value === null || props.answered) return
    props.onAnswer(isCloseEnough(props.problem, value))
  }
  return (
    <form
      className="problem__numeric"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <input
        inputMode="decimal"
        value={text}
        disabled={props.answered}
        placeholder="e.g. 0.017 or 1.7e-2 or 1.7 x 10^-2"
        onChange={(event) => setText(event.target.value)}
        autoFocus
      />
      {props.problem.unit && <span className="problem__unit">{props.problem.unit}</span>}
      {!props.answered && (
        <Button variant="primary" type="submit" disabled={value === null}>
          Check
        </Button>
      )}
    </form>
  )
}

function ChoiceInput(props: { problem: ChoiceProblem; seed: number; answered: boolean; onAnswer: (correct: boolean) => void }) {
  // Shuffle once per problem, deterministically from its seed.
  const order = useMemo(
    () => createRng(props.seed ^ 0x9e3779b9).shuffle(props.problem.options.map((_, i) => i)),
    [props.problem, props.seed],
  )
  const [chosen, setChosen] = useState<number | null>(null)
  return (
    <div className="problem__choices">
      {order.map((index) => {
        const isCorrect = index === props.problem.correct
        const state = !props.answered ? '' : isCorrect ? ' choice--right' : index === chosen ? ' choice--wrong' : ''
        return (
          <button
            key={index}
            type="button"
            className={'choice' + state}
            disabled={props.answered}
            onClick={() => {
              setChosen(index)
              props.onAnswer(isCorrect)
            }}
          >
            <Markdown inline>{props.problem.options[index]}</Markdown>
          </button>
        )
      })}
    </div>
  )
}

function OrderInput(props: { problem: OrderProblem; seed: number; answered: boolean; onAnswer: (correct: boolean) => void }) {
  const initial = useMemo(() => {
    const indices = props.problem.items.map((_, i) => i)
    let shuffled = createRng(props.seed ^ 0x51ed27).shuffle(indices)
    // Never start already solved.
    if (shuffled.every((value, i) => value === i)) shuffled = [...shuffled.slice(1), shuffled[0]]
    return shuffled
  }, [props.problem, props.seed])
  const [order, setOrder] = useState(initial)
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return
    const next = [...order]
    ;[next[from], next[to]] = [next[to], next[from]]
    setOrder(next)
  }
  return (
    <Stack tight>
      <ol className="problem__order">
        {order.map((index, position) => (
          <li key={index} className={props.answered ? (index === position ? 'order--right' : 'order--wrong') : ''}>
            <span className="problem__order-text">
              <Markdown inline>{props.problem.items[index]}</Markdown>
            </span>
            {!props.answered && (
              <span className="problem__order-buttons">
                <button type="button" aria-label="Move up" onClick={() => move(position, position - 1)} disabled={position === 0}>
                  ↑
                </button>
                <button
                  type="button"
                  aria-label="Move down"
                  onClick={() => move(position, position + 1)}
                  disabled={position === order.length - 1}
                >
                  ↓
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>
      {!props.answered && (
        <div>
          <Button variant="primary" onClick={() => props.onAnswer(order.every((value, i) => value === i))}>
            Check order
          </Button>
        </div>
      )}
    </Stack>
  )
}

function ExplainInput(props: { problem: ExplainProblem; answered: boolean; onAnswer: (correct: boolean) => void }) {
  const settings = assistantSettings.use()
  const [text, setText] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [grading, setGrading] = useState(false)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [error, setError] = useState<string | null>(null)

  const askClaude = async () => {
    setGrading(true)
    setError(null)
    try {
      // The Claude SDK loads only when someone actually asks for grading.
      const { gradeExplanation } = await import('@/assistant/grade')
      const result = await gradeExplanation(props.problem, text)
      setVerdict(result)
      setRevealed(true)
      props.onAnswer(result.verdict === 'right')
    } catch (problem) {
      setError((problem as Error).message)
    } finally {
      setGrading(false)
    }
  }

  return (
    <Stack tight>
      <textarea
        rows={5}
        value={text}
        disabled={props.answered || revealed || grading}
        placeholder="Write your answer in your own words."
        onChange={(event) => setText(event.target.value)}
      />
      {error && <Notice tone="bad">{error}</Notice>}
      {!props.answered && (
        <Row>
          {!revealed && isAssistantReady(settings) && (
            <Button variant="primary" disabled={text.trim().length < 15 || grading} onClick={askClaude}>
              {grading ? 'Checking…' : 'Check with Claude'}
            </Button>
          )}
          {!revealed && (
            <Button variant={isAssistantReady(settings) ? 'default' : 'primary'} disabled={grading || text.trim().length < 15} onClick={() => setRevealed(true)}>
              Compare with the model answer
            </Button>
          )}
        </Row>
      )}
      {verdict && (
        <Notice tone={verdict.verdict === 'right' ? 'info' : 'warn'}>
          <strong>Claude: {verdict.verdict === 'partly' ? 'partly there' : verdict.verdict}.</strong> {verdict.feedback}
        </Notice>
      )}
      {revealed && (
        <div className="problem__solution">
          <strong>Model answer.</strong>
          <Markdown>{props.problem.modelAnswer}</Markdown>
          <div className="muted" style={{ fontSize: '0.85rem', marginTop: 6 }}>
            A good answer covers: {props.problem.rubric.join('; ')}.
          </div>
        </div>
      )}
      {revealed && !verdict && !props.answered && (
        <Row>
          <Button variant="primary" onClick={() => props.onAnswer(true)}>
            I covered the key points
          </Button>
          <Button onClick={() => props.onAnswer(false)}>I missed some</Button>
        </Row>
      )}
    </Stack>
  )
}
