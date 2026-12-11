import { useEffect, useRef, useState } from 'react'
import { Button, Slider } from '@/shared/ui'
import { gaussian } from './physics'
import { cssColor, prepareCanvas, SimFrame, startLoop } from './SimFrame'

/**
 * Walkers released at the centre of a plane, each kicked at random every step. Each kick has variance
 * 2·D·dt per axis, so in two dimensions the mean-square distance should rise as 4Dt. The plot on the right
 * draws the measured mean-square distance against that line.
 */
const FIELD_UM = 40 // width of the field shown, in µm
const SIM_DT = 0.002 // seconds per step

export default function RandomWalkSim(props: { caption?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [D, setD] = useState(10)
  const [count, setCount] = useState(300)
  const [running, setRunning] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [readout, setReadout] = useState({ t: 0, msd: 0 })
  const world = useRef({ xs: new Float64Array(0), ys: new Float64Array(0), t: 0, history: [] as { t: number; msd: number }[] })

  const reset = (n = count) => {
    world.current = { xs: new Float64Array(n), ys: new Float64Array(n), t: 0, history: [] }
    setReadout({ t: 0, msd: 0 })
  }

  // A new D or walker count starts a fresh release.
  useEffect(() => reset(count), [count, D])

  useEffect(() => {
    let frames = 0
    return startLoop((dt) => {
      const w = world.current
      if (running) {
        // Simulated seconds per real second: 1x shows the first second of spreading over a real second.
        const steps = Math.max(1, Math.round((dt * speed) / SIM_DT))
        const sigma = Math.sqrt(2 * D * SIM_DT)
        for (let s = 0; s < steps; s++) {
          for (let i = 0; i < w.xs.length; i++) {
            w.xs[i] += sigma * gaussian()
            w.ys[i] += sigma * gaussian()
          }
          w.t += SIM_DT
        }
        let sum = 0
        for (let i = 0; i < w.xs.length; i++) sum += w.xs[i] ** 2 + w.ys[i] ** 2
        const msd = w.xs.length ? sum / w.xs.length : 0
        w.history.push({ t: w.t, msd })
        // Keep the whole run but thin it out, so the plot always starts at zero.
        if (w.history.length > 600) w.history = w.history.filter((_, i) => i % 2 === 0)
        if (++frames % 6 === 0) setReadout({ t: w.t, msd })
      }
      draw(canvas.current, w, D)
    })
  }, [D, running, speed])

  return (
    <SimFrame
      title="Random walkers spreading"
      caption={props.caption}
      readout={
        <>
          <span>
            time <b>{readout.t.toFixed(2)} s</b>
          </span>
          <span>
            measured ⟨r²⟩ <b>{readout.msd.toFixed(1)} µm²</b>
          </span>
          <span>
            4Dt <b>{(4 * D * readout.t).toFixed(1)} µm²</b>
          </span>
          <span>
            rms distance <b>{Math.sqrt(readout.msd).toFixed(1)} µm</b>
          </span>
        </>
      }
      controls={
        <>
          <Button size="small" onClick={() => setRunning(!running)}>
            {running ? 'Pause' : 'Play'}
          </Button>
          <Button size="small" onClick={() => reset()}>
            Release again
          </Button>
          <Slider label="D" value={D} min={1} max={100} step={1} format={(v) => `${v} µm²/s`} onChange={setD} />
          <Slider label="Walkers" value={count} min={20} max={1000} step={20} format={String} onChange={setCount} />
          <Slider label="Speed" value={speed} min={0.25} max={4} step={0.25} format={(v) => `${v}×`} onChange={setSpeed} />
        </>
      }
    >
      <canvas ref={canvas} style={{ height: 320 }} />
    </SimFrame>
  )
}

function draw(canvas: HTMLCanvasElement | null, w: { xs: Float64Array; ys: Float64Array; t: number; history: { t: number; msd: number }[] }, D: number) {
  if (!canvas) return
  const ctx = prepareCanvas(canvas)
  const { width, height } = canvas.getBoundingClientRect()
  ctx.clearRect(0, 0, width, height)
  const plotWidth = Math.min(280, width * 0.42)
  const fieldWidth = width - plotWidth - 12
  const scale = Math.min(fieldWidth, height) / FIELD_UM
  const cx = fieldWidth / 2
  const cy = height / 2

  // Scale bar: 10 µm
  ctx.strokeStyle = '#9198a8'
  ctx.fillStyle = '#9198a8'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(12, height - 14)
  ctx.lineTo(12 + 10 * scale, height - 14)
  ctx.stroke()
  ctx.font = '11px system-ui'
  ctx.fillText('10 µm', 12, height - 20)

  // The expected rms circle, radius sqrt(4Dt)
  const radius = Math.sqrt(4 * D * w.t) * scale
  ctx.strokeStyle = cssColor('--teal')
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.arc(cx, cy, radius, 0, Math.PI * 2)
  ctx.stroke()
  ctx.setLineDash([])

  ctx.fillStyle = cssColor('--voice')
  for (let i = 0; i < w.xs.length; i++) {
    const x = cx + w.xs[i] * scale
    const y = cy + w.ys[i] * scale
    if (x < 0 || x > fieldWidth || y < 0 || y > height) continue
    ctx.fillRect(x - 1.5, y - 1.5, 3, 3)
  }

  // Plot: measured mean-square displacement vs time, against 4Dt
  const left = fieldWidth + 12
  const top = 16
  const plotH = height - 44
  ctx.strokeStyle = '#2b303b'
  ctx.strokeRect(left, top, plotWidth - 4, plotH)
  const tMax = Math.max(0.5, w.t)
  const yMax = Math.max(4 * D * tMax, ...w.history.map((p) => p.msd)) * 1.05
  const px = (t: number) => left + (t / tMax) * (plotWidth - 4)
  const py = (v: number) => top + plotH - (v / yMax) * plotH
  ctx.strokeStyle = cssColor('--teal')
  ctx.setLineDash([4, 4])
  ctx.beginPath()
  ctx.moveTo(px(0), py(0))
  ctx.lineTo(px(tMax), py(4 * D * tMax))
  ctx.stroke()
  ctx.setLineDash([])
  ctx.strokeStyle = cssColor('--voice')
  ctx.lineWidth = 2
  ctx.beginPath()
  w.history.forEach((point, i) => (i === 0 ? ctx.moveTo(px(point.t), py(point.msd)) : ctx.lineTo(px(point.t), py(point.msd))))
  ctx.stroke()
  ctx.fillStyle = '#9198a8'
  ctx.fillText('⟨r²⟩ vs time', left + 6, top + 14)
  ctx.fillText('dashed: 4Dt', left + 6, top + 28)
  ctx.fillText(`${tMax.toFixed(1)} s`, left + plotWidth - 40, height - 12)
}
