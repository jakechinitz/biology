import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Slider, Tabs } from '@/shared/ui'
import { circuitRates, rk4, type CircuitMode } from './models'
import { Plot } from './Plot'
import { SimFrame, startLoop } from './SimFrame'

const WINDOW = 20 // lifetimes shown
const COLORS = ['var(--accent)', 'var(--voice)', 'var(--teal)']
const NAMES: Record<CircuitMode, string[]> = {
  simple: ['Protein X'],
  negative: ['X, repressing itself'],
  toggle: ['Protein A', 'Protein B'],
  repressilator: ['A', 'B', 'C'],
}
const START: Record<CircuitMode, number[]> = { simple: [0], negative: [0], toggle: [2, 0.2], repressilator: [1, 1.5, 2] }

/** Steady state of negative autoregulation, found by bisection, so the simple-regulation reference matches it. */
function negativeSteadyState(beta: number, n: number): number {
  let lo = 0
  let hi = beta
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    if (beta / (1 + mid ** n) - mid > 0) lo = mid
    else hi = mid
  }
  return lo
}

/**
 * Gene circuits running in real time. Time is in protein lifetimes (1/α) and levels in units of the repression
 * threshold K, so the curves are comparable across circuits.
 */
export default function GeneCircuitSim(props: { caption?: string }) {
  const [mode, setMode] = useState<CircuitMode>('negative')
  const [beta, setBeta] = useState(10)
  const [n, setN] = useState(2)
  const [speed, setSpeed] = useState(2) // lifetimes per second
  const state = useRef({ x: START.negative, ref: [0], t: 0 })
  const [history, setHistory] = useState<{ t: number; x: number[]; ref: number }[]>([])
  const referenceBeta = useMemo(() => negativeSteadyState(beta, n), [beta, n])

  const restart = (next: CircuitMode = mode) => {
    state.current = { x: [...START[next]], ref: [0], t: 0 }
    setHistory([])
  }
  useEffect(() => restart(mode), [mode]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    let frames = 0
    const buffer: { t: number; x: number[]; ref: number }[] = []
    return startLoop((dt) => {
      const s = state.current
      const total = dt * speed
      const steps = Math.ceil(total / 0.01)
      for (let i = 0; i < steps; i++) {
        s.x = rk4((y) => circuitRates(mode, y, { beta, n }), s.x, total / steps)
        s.ref = rk4((y) => circuitRates('simple', y, { beta: referenceBeta, n }), s.ref, total / steps)
        s.t += total / steps
      }
      buffer.push({ t: s.t, x: [...s.x], ref: s.ref[0] })
      while (buffer.length && buffer[0].t < s.t - WINDOW) buffer.shift()
      if (++frames % 2 === 0) setHistory([...buffer])
    })
  }, [mode, beta, n, speed, referenceBeta])

  const now = history.length ? history[history.length - 1].t : 0
  const t0 = Math.max(0, now - WINDOW)
  const yMax = Math.max(2, beta * 1.05)
  const kick = (index: number) => {
    const x = [...state.current.x]
    x[index] = beta
    x.forEach((_, i) => i !== index && (x[i] = 0))
    state.current.x = x
  }

  return (
    <SimFrame
      title="Gene circuits"
      caption={props.caption}
      readout={
        <>
          <span>
            Time <b>{now.toFixed(1)}</b> lifetimes
          </span>
          {history.length > 0 &&
            NAMES[mode].map((name, i) => (
              <span key={name}>
                {name} <b>{history[history.length - 1].x[i].toFixed(2)}</b>
              </span>
            ))}
        </>
      }
      controls={
        <>
          <Tabs
            value={mode}
            tabs={[
              { value: 'simple', label: 'Simple' },
              { value: 'negative', label: 'Negative autoregulation' },
              { value: 'toggle', label: 'Toggle switch' },
              { value: 'repressilator', label: 'Repressilator' },
            ]}
            onChange={setMode}
          />
          <Slider label="Production β (max level)" value={beta} min={1} max={30} step={0.5} onChange={setBeta} />
          <Slider label="Hill coefficient n" value={n} min={1} max={4} step={0.1} format={(v) => v.toFixed(1)} onChange={setN} />
          <Slider label="Speed" value={speed} min={0.5} max={6} step={0.5} format={(v) => `${v} lifetimes/s`} onChange={setSpeed} />
          <Button size="small" onClick={() => restart()}>
            Restart
          </Button>
          {mode === 'toggle' && (
            <>
              <Button size="small" onClick={() => kick(0)}>
                Pulse A on
              </Button>
              <Button size="small" onClick={() => kick(1)}>
                Pulse B on
              </Button>
            </>
          )}
        </>
      }
    >
      <Plot
        x={{ min: t0, max: t0 + WINDOW, label: 'Time (protein lifetimes)' }}
        y={{ min: 0, max: yMax, label: 'Protein level (units of K)' }}
        series={[
          ...(mode === 'negative'
            ? [{ points: history.map((h) => [h.t, h.ref] as [number, number]), color: '#9aa3b2', dashed: true, label: 'Simple regulation, same steady state' }]
            : []),
          ...NAMES[mode].map((name, i) => ({ points: history.map((h) => [h.t, h.x[i]] as [number, number]), color: COLORS[i], label: name })),
        ]}
      />
    </SimFrame>
  )
}
