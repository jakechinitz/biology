import { useEffect, useMemo, useRef, useState } from 'react'
import { Markdown } from '@/shared/markdown/Markdown'
import { Button, Slider } from '@/shared/ui'
import { AEROBIC, ANAEROBIC, ENTITIES, entityKind, LAYOUT, type Counters, type Point, type Step } from './model'
import './glucose.css'

const DWELL = 3.2 // seconds to read a step before autoplay moves on, at 1×

/**
 * One glucose molecule through the cell: its six carbons as dots, electron carriers as glowing packets,
 * pumped protons, the rotor of ATP synthase, and a running score. Steps can be played or stepped through,
 * and oxygen switched off to see what a cell gets without it.
 */
export function GlucoseAnimation() {
  const [oxygen, setOxygen] = useState(true)
  const steps = oxygen ? AEROBIC : ANAEROBIC
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [t, setT] = useState(1) // 0..1 progress of the transition into `index`
  const clock = useRef({ t: 1, dwell: 0 })

  // Switching oxygen restarts from the top. Done in the handler, not an effect, so the index never points past
  // the end of the shorter anaerobic path for a render.
  const switchOxygen = (on: boolean) => {
    setOxygen(on)
    setIndex(0)
    setPlaying(false)
    clock.current = { t: 1, dwell: 0 }
    setT(1)
  }

  const goTo = (next: number) => {
    if (next < 0 || next >= steps.length) return
    setIndex(next)
    clock.current = { t: 0, dwell: 0 }
    setT(0)
  }

  useEffect(() => {
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * speed
      last = now
      const c = clock.current
      if (c.t < 1) {
        c.t = Math.min(1, c.t + dt / steps[index].seconds)
        setT(c.t)
      } else if (playing) {
        c.dwell += dt
        if (c.dwell >= DWELL) {
          if (index < steps.length - 1) goTo(index + 1)
          else setPlaying(false)
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [index, playing, speed, steps]) // eslint-disable-line react-hooks/exhaustive-deps

  const step = steps[Math.min(index, steps.length - 1)]
  const previous = steps[Math.max(0, Math.min(index, steps.length - 1) - 1)]
  const eased = ease(t)
  const counters = lerpCounters(index === 0 ? step.counters : previous.counters, step.counters, eased)

  return (
    <div className="glucose">
      <div className="glucose__stage">
        <Drawing step={step} previous={index === 0 ? step : previous} t={eased} rawT={t} counters={counters} oxygen={oxygen} />
      </div>
      <div className="glucose__panel">
        <div className="glucose__counters">
          <Counter label="ATP (net)" value={counters.atp} tone="atp" />
          {oxygen ? (
            <>
              <Counter label="NADH" value={counters.nadh} tone="nadh" />
              <Counter label="FADH₂" value={counters.fadh2} tone="nadh" />
              <Counter label="H⁺ pumped" value={counters.protons} tone="proton" />
              <Counter label="CO₂ out" value={counters.co2} />
              <Counter label="O₂ used" value={counters.o2} />
            </>
          ) : (
            <>
              <Counter label="NADH" value={counters.nadh} tone="nadh" />
              <Counter label="Lactate out" value={counters.lactate} />
              <Counter label="CO₂ out" value={counters.co2} />
            </>
          )}
        </div>
        <div className="glucose__narration">
          <div className="glucose__step">
            Step {index + 1} of {steps.length} · {step.place}
          </div>
          <h3>{step.title}</h3>
          <Markdown>{step.text}</Markdown>
        </div>
        <div className="glucose__controls">
          <Button size="small" onClick={() => goTo(index - 1)} disabled={index === 0}>
            ← Back
          </Button>
          <Button
            size="small"
            variant="primary"
            onClick={() => {
              if (!playing && index === steps.length - 1) goTo(0)
              setPlaying(!playing)
            }}
          >
            {playing ? 'Pause' : index === steps.length - 1 ? 'Replay' : 'Play'}
          </Button>
          <Button size="small" onClick={() => goTo(index + 1)} disabled={index === steps.length - 1}>
            Next →
          </Button>
          <Button size="small" onClick={() => goTo(0)}>
            Restart
          </Button>
          <label className="glucose__toggle">
            <input type="checkbox" checked={oxygen} onChange={(event) => switchOxygen(event.target.checked)} /> Oxygen
          </label>
          <Slider label="Speed" value={speed} min={0.5} max={3} step={0.25} format={(v) => `${v}×`} onChange={setSpeed} />
        </div>
        <p className="glucose__note">
          Animation, drawn from the standard pathway. Not to scale: a mitochondrion is about 1 µm long and each enzyme step
          takes far less than a second. A working cell runs this for vast numbers of glucose molecules at once; this follows
          one.
        </p>
      </div>
    </div>
  )
}

function Counter(props: { label: string; value: number; tone?: 'atp' | 'nadh' | 'proton' }) {
  return (
    <div className={`gcount ${props.tone ? `gcount--${props.tone}` : ''}`}>
      <div className="gcount__value">{props.value > 0 && props.tone === 'atp' ? `+${props.value}` : props.value}</div>
      <div className="gcount__label">{props.label}</div>
    </div>
  )
}

function Drawing(props: { step: Step; previous: Step; t: number; rawT: number; counters: Counters; oxygen: boolean }) {
  const { step, previous, t } = props
  const L = LAYOUT
  const focus = step.focus
  const protonDots = useMemo(() => scatter(112, 7), [])
  const visibleProtons = Math.round(props.counters.protons)
  // ATP synthase rotor: about 9 turns while 28 ATP are made, during the synthase step only.
  const rotor = step.id === 'synthase' ? props.rawT * 9.3 * 360 : 0
  // An electron hopping I → III → IV during the transport step.
  const electron = step.id === 'etc' && props.rawT < 1 ? electronAt((props.rawT * 8) % 1) : null

  return (
    <svg viewBox={`0 0 ${L.width} ${L.height}`} role="img" aria-label={step.title}>
      <defs>
        <radialGradient id="g-nadh">
          <stop offset="0%" stopColor="#ffe9a8" />
          <stop offset="100%" stopColor="#f2c94c" stopOpacity="0.2" />
        </radialGradient>
      </defs>

      {/* Cell */}
      <text x={10} y={20} className="g-label">outside</text>
      <rect x={L.cell.x} y={L.cell.y} width={L.cell.w} height={L.cell.h} rx={40} className="g-cell" />
      <text x={L.cell.x + 18} y={L.cell.y + 26} className="g-label">cytosol</text>

      {/* GLUT transporter */}
      <g className={focus === 'glut' ? 'g-focus' : ''}>
        <rect x={L.glut.x - 9} y={L.glut.y - 18} width={18} height={36} rx={6} className="g-protein" />
        <text x={L.glut.x} y={L.glut.y + 34} textAnchor="middle" className="g-small">GLUT</text>
      </g>

      {/* Glycolysis zone */}
      <text x={300} y={290} textAnchor="middle" className={focus === 'glycolysis' ? 'g-zone g-zone--on' : 'g-zone'}>
        glycolysis
      </text>
      {focus === 'ldh' && (
        <text x={250} y={330} textAnchor="middle" className="g-zone g-zone--on">
          lactate dehydrogenase
        </text>
      )}

      {/* Mitochondrion */}
      <rect x={L.mitoOuter.x} y={L.mitoOuter.y} width={L.mitoOuter.w} height={L.mitoOuter.h} rx={70} className="g-mito-outer" />
      <rect x={L.mitoInner.x} y={L.mitoInner.y} width={L.mitoInner.w} height={L.mitoInner.h} rx={54} className="g-mito-inner" />
      <text x={L.mitoOuter.x + 30} y={L.mitoOuter.y - 8} className="g-label">mitochondrion</text>
      <text x={L.mitoInner.x + 20} y={L.mitoInner.y + L.mitoInner.h - 16} className="g-label">matrix</text>
      <text x={L.mitoInner.x + 70} y={L.mitoInner.y + L.mitoInner.h + 14} className="g-small">
        between the membranes
      </text>

      {/* Krebs cycle */}
      <circle
        cx={L.krebs.x}
        cy={L.krebs.y}
        r={L.krebs.r}
        className={focus === 'krebs' && props.oxygen ? 'g-krebs g-krebs--on' : 'g-krebs'}
        style={{ transform: focus === 'krebs' ? `rotate(${t * 720}deg)` : undefined, transformOrigin: `${L.krebs.x}px ${L.krebs.y}px` }}
      />

      {/* Electron transport chain and ATP synthase on the inner membrane */}
      {(['I', 'II', 'III', 'IV'] as const).map((name) => (
        <g key={name} className={focus === 'etc' ? 'g-focus' : ''}>
          <rect x={L.complexes[name] - 17} y={L.complexes.y - 16} width={34} height={32} rx={7} className={`g-complex ${!props.oxygen && focus === 'etc' ? 'g-complex--jammed' : ''}`} />
          <text x={L.complexes[name]} y={L.complexes.y + 4} textAnchor="middle" className="g-small g-on-dark">
            {name}
          </text>
        </g>
      ))}
      {step.id === 'etc' && props.oxygen && (
        <text x={L.complexes.IV} y={L.complexes.y + 46} textAnchor="middle" className="g-small">
          O₂ → H₂O
        </text>
      )}
      <g className={focus === 'synthase' ? 'g-focus' : ''}>
        <rect x={L.complexes.synthase - 6} y={L.complexes.y + 10} width={12} height={34} className="g-protein" />
        <circle cx={L.complexes.synthase} cy={L.complexes.y + 52} r={14} className="g-protein" />
        <g style={{ transform: `rotate(${rotor}deg)`, transformOrigin: `${L.complexes.synthase}px ${L.complexes.y}px` }}>
          <ellipse cx={L.complexes.synthase} cy={L.complexes.y} rx={22} ry={9} className="g-rotor" />
          <line x1={L.complexes.synthase - 18} y1={L.complexes.y} x2={L.complexes.synthase + 18} y2={L.complexes.y} className="g-rotor-spoke" />
        </g>
        <text x={L.complexes.synthase} y={L.complexes.y + 82} textAnchor="middle" className="g-small">
          ATP synthase
        </text>
      </g>

      {/* Pumped protons in the intermembrane space */}
      {protonDots.slice(0, visibleProtons).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={2.2} className="g-proton" />
      ))}
      {step.id === 'synthase' && props.rawT < 1 && (
        <circle cx={L.complexes.synthase} cy={L.complexes.y - 20 + ((props.rawT * 40) % 1) * 40} r={3} className="g-proton" />
      )}
      {electron && <circle cx={electron.x} cy={electron.y} r={4} className="g-electron" />}

      {/* Carbons and carriers */}
      {ENTITIES.map((id) => {
        const from = previous.positions[id]
        const to = step.positions[id]
        if (!from && !to) return null
        const point = from && to ? lerp(from, to, t) : (to ?? from)!
        const opacity = from && to ? 1 : to ? t : 1 - t
        const kind = entityKind(id)
        const outside = kind === 'carbon' && point.x > L.cell.x + L.cell.w - 4
        if (kind === 'carbon')
          return (
            <g key={id} opacity={opacity}>
              <circle cx={point.x} cy={point.y} r={7} className={outside ? 'g-carbon g-carbon--co2' : 'g-carbon'} />
              {outside && (
                <text x={point.x + 12} y={point.y + 4} className="g-small">
                  CO₂
                </text>
              )}
            </g>
          )
        return <circle key={id} cx={point.x} cy={point.y} r={kind === 'nadh' ? 7 : 6} fill="url(#g-nadh)" opacity={opacity} className={kind === 'fadh2' ? 'g-fadh2' : ''} />
      })}

      {/* Labels for the carbon groups */}
      {step.labels.map((label, i) => (
        <text key={i} x={label.at.x} y={label.at.y} textAnchor="middle" className="g-tag" opacity={t}>
          {label.text}
        </text>
      ))}
    </svg>
  )
}

function lerp(a: Point, b: Point, t: number): Point {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
}

function lerpCounters(a: Counters, b: Counters, t: number): Counters {
  const out = {} as Counters
  for (const key of Object.keys(b) as (keyof Counters)[]) out[key] = Math.round(a[key] + (b[key] - a[key]) * t)
  return out
}

function ease(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2
}

/** Fixed pseudo-random spots in the intermembrane space above the inner membrane's top edge. */
function scatter(count: number, seed: number): Point[] {
  const L = LAYOUT
  const points: Point[] = []
  let s = seed
  const next = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  for (let i = 0; i < count; i++) {
    points.push({ x: L.mitoInner.x + 40 + next() * (L.mitoInner.w - 80), y: L.mitoOuter.y + 8 + next() * (L.mitoInner.y - L.mitoOuter.y - 26) })
  }
  return points
}

/** Position of an electron hopping I → III → IV, `phase` 0..1. */
function electronAt(phase: number): Point {
  const c = LAYOUT.complexes
  const stops = [c.I, c.III, c.IV]
  const segment = Math.min(1.999, phase * 2)
  const i = Math.floor(segment)
  const local = segment - i
  return { x: stops[i] + (stops[i + 1] - stops[i]) * local, y: c.y + 24 - Math.sin(local * Math.PI) * 10 }
}
