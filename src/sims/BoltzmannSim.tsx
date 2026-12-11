import { useEffect, useRef, useState } from 'react'
import { BOLTZMANN, AVOGADRO } from '@/course/constants'
import { Slider } from '@/shared/ui'
import { upperFraction } from './physics'
import { SimFrame, startLoop } from './SimFrame'

const N = 400
const COLUMNS = 40

/**
 * 400 molecules, each in a low or a high energy state, kicked by thermal energy. Each one flips with
 * the probabilities that make the populations settle at the Boltzmann ratio e^(−ΔE/kT). Change the gap
 * or the temperature and watch the populations move, and how many flips happen each moment.
 */
export default function BoltzmannSim(props: { caption?: string }) {
  const [gap, setGap] = useState(5) // kJ/mol
  const [celsius, setCelsius] = useState(37)
  const kT = (BOLTZMANN * (celsius + 273.15) * AVOGADRO) / 1000 // kJ/mol
  const expected = upperFraction(gap, kT)
  const states = useRef<Uint8Array>(new Uint8Array(N))
  const [snapshot, setSnapshot] = useState({ up: 0, flips: 0 })

  useEffect(() => {
    let frames = 0
    return startLoop(() => {
      // Each frame, every molecule tries to flip: up→down always allowed, down→up with the Boltzmann factor
      // (Metropolis rule). Attempt rate scaled down so the flicker is visible.
      const attempt = 0.08
      let flips = 0
      const s = states.current
      for (let i = 0; i < N; i++) {
        if (Math.random() > attempt) continue
        if (s[i] === 1) {
          s[i] = 0
          flips++
        } else if (Math.random() < Math.exp(-gap / kT)) {
          s[i] = 1
          flips++
        }
      }
      if (++frames % 3 === 0) setSnapshot({ up: s.reduce((a, b) => a + b, 0), flips })
    })
  }, [gap, kT])

  return (
    <SimFrame
      title="Two states and the Boltzmann factor"
      caption={props.caption}
      readout={
        <>
          <span>
            ΔE/kT <b>{(gap / kT).toFixed(2)}</b>
          </span>
          <span>
            In the high state now <b>{((snapshot.up / N) * 100).toFixed(0)}%</b>
          </span>
          <span>
            Boltzmann prediction <b>{(expected * 100).toFixed(1)}%</b>
          </span>
          <span>
            kT <b>{kT.toFixed(2)} kJ/mol</b>
          </span>
        </>
      }
      controls={
        <>
          <Slider label="Energy gap ΔE" value={gap} min={0} max={40} step={0.5} format={(v) => `${v} kJ/mol`} onChange={setGap} />
          <Slider label="Temperature" value={celsius} min={-50} max={150} step={1} format={(c) => `${c} °C`} onChange={setCelsius} />
        </>
      }
    >
      <svg viewBox="0 0 760 260" role="img" aria-label="Molecules in a low or high energy state">
        <text x={20} y={56} fontSize={12} fill="var(--text-muted)">High energy</text>
        <text x={20} y={172} fontSize={12} fill="var(--text-muted)">Low energy</text>
        <line x1={110} x2={740} y1={60} y2={60} stroke="var(--accent)" strokeOpacity={0.5} />
        <line x1={110} x2={740} y1={160} y2={160} stroke="var(--voice)" strokeOpacity={0.5} />
        <Molecules up={snapshot.up} />
        <line x1={70} x2={70} y1={62} y2={158} stroke="var(--text-muted)" />
        <text x={78} y={114} fontSize={12} fill="var(--text)">ΔE</text>
      </svg>
    </SimFrame>
  )
}

/** Molecules packed onto two shelves: high-energy ones above the upper line, low-energy ones below the lower. */
function Molecules(props: { up: number }) {
  const dot = (i: number, high: boolean) => {
    const column = i % COLUMNS
    const row = Math.floor(i / COLUMNS)
    const x = 120 + column * 15.5
    const y = high ? 52 - row * 7.5 : 168 + row * 7.5
    return <circle key={`${high ? 'h' : 'l'}${i}`} cx={x} cy={y} r={3.2} fill={high ? 'var(--accent)' : 'var(--voice)'} />
  }
  return (
    <g>
      {Array.from({ length: props.up }, (_, i) => dot(i, true))}
      {Array.from({ length: N - props.up }, (_, i) => dot(i, false))}
    </g>
  )
}
