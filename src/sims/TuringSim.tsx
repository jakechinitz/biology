import { useEffect, useRef, useState } from 'react'
import { Button, Slider, Tabs } from '@/shared/ui'
import { prepareCanvas, SimFrame, startLoop } from './SimFrame'

const N = 128
const PRESETS = {
  spots: { feed: 0.035, kill: 0.065, label: 'Spots' },
  stripes: { feed: 0.042, kill: 0.059, label: 'Stripes and mazes' },
  dividing: { feed: 0.0367, kill: 0.0649, label: 'Dividing spots' },
  waves: { feed: 0.014, kill: 0.045, label: 'Waves' },
} as const
type Preset = keyof typeof PRESETS

/**
 * Gray–Scott reaction–diffusion: a substrate U is fed in and consumed by an autocatalyst V (U + 2V → 3V), which is
 * removed at the kill rate. U diffuses twice as fast as V. From a few random seeds, the feed and kill rates decide
 * the pattern. A model of the logic behind Turing patterns, not of any particular tissue.
 */
export default function TuringSim(props: { caption?: string }) {
  const [preset, setPreset] = useState<Preset>('stripes')
  const [feed, setFeed] = useState<number>(PRESETS.stripes.feed)
  const [kill, setKill] = useState<number>(PRESETS.stripes.kill)
  const [speed, setSpeed] = useState(10)
  const canvas = useRef<HTMLCanvasElement>(null)
  const grid = useRef({ u: new Float32Array(N * N), v: new Float32Array(N * N), u2: new Float32Array(N * N), v2: new Float32Array(N * N) })
  const params = useRef({ feed, kill, speed })
  params.current = { feed, kill, speed }

  const seed = () => {
    const g = grid.current
    g.u.fill(1)
    g.v.fill(0)
    for (let k = 0; k < 14; k++) {
      const cx = 10 + Math.floor(Math.random() * (N - 20))
      const cy = 10 + Math.floor(Math.random() * (N - 20))
      for (let y = -3; y <= 3; y++)
        for (let x = -3; x <= 3; x++) {
          const i = (cy + y) * N + cx + x
          g.u[i] = 0.5
          g.v[i] = 0.25 + Math.random() * 0.05
        }
    }
  }

  useEffect(() => {
    seed()
    const image = new ImageData(N, N)
    const off = document.createElement('canvas')
    off.width = N
    off.height = N
    const offContext = off.getContext('2d')!
    return startLoop(() => {
      const g = grid.current
      const { feed: F, kill: K, speed: iterations } = params.current
      for (let it = 0; it < iterations; it++) {
        for (let y = 0; y < N; y++) {
          const up = ((y + N - 1) % N) * N
          const down = ((y + 1) % N) * N
          const row = y * N
          for (let x = 0; x < N; x++) {
            const left = (x + N - 1) % N
            const right = (x + 1) % N
            const i = row + x
            const u = g.u[i]
            const v = g.v[i]
            const lu = g.u[row + left] + g.u[row + right] + g.u[up + x] + g.u[down + x] - 4 * u
            const lv = g.v[row + left] + g.v[row + right] + g.v[up + x] + g.v[down + x] - 4 * v
            const uvv = u * v * v
            g.u2[i] = u + (0.2 * lu - uvv + F * (1 - u))
            g.v2[i] = v + (0.1 * lv + uvv - (F + K) * v)
          }
        }
        ;[g.u, g.u2] = [g.u2, g.u]
        ;[g.v, g.v2] = [g.v2, g.v]
      }
      for (let i = 0; i < N * N; i++) {
        const v = Math.min(1, g.v[i] * 3)
        image.data[i * 4] = 15 + v * 227
        image.data[i * 4 + 1] = 17 + v * 148
        image.data[i * 4 + 2] = 21 + v * 44
        image.data[i * 4 + 3] = 255
      }
      offContext.putImageData(image, 0, 0)
      const element = canvas.current
      if (!element) return
      const context = prepareCanvas(element)
      const { width, height } = element.getBoundingClientRect()
      context.imageSmoothingEnabled = true
      const size = Math.min(width, height)
      context.fillStyle = '#0b0d11'
      context.fillRect(0, 0, width, height)
      context.drawImage(off, (width - size) / 2, 0, size, size)
    })
  }, [])

  const choose = (next: Preset) => {
    setPreset(next)
    setFeed(PRESETS[next].feed)
    setKill(PRESETS[next].kill)
    seed()
  }

  return (
    <SimFrame
      title="Turing patterns (reaction–diffusion)"
      caption={props.caption}
      readout={
        <>
          <span>
            Feed <b>{feed.toFixed(4)}</b>
          </span>
          <span>
            Kill <b>{kill.toFixed(4)}</b>
          </span>
          <span>
            The inhibiting substrate diffuses <b>2×</b> faster than the activator
          </span>
        </>
      }
      controls={
        <>
          <Tabs value={preset} tabs={(Object.keys(PRESETS) as Preset[]).map((key) => ({ value: key, label: PRESETS[key].label }))} onChange={choose} />
          <Slider label="Feed rate" value={feed} min={0.01} max={0.08} step={0.0005} format={(v) => v.toFixed(4)} onChange={setFeed} />
          <Slider label="Kill rate" value={kill} min={0.04} max={0.07} step={0.0005} format={(v) => v.toFixed(4)} onChange={setKill} />
          <Slider label="Speed" value={speed} min={1} max={30} step={1} format={(v) => `${v} steps/frame`} onChange={setSpeed} />
          <Button size="small" onClick={seed}>
            Reseed
          </Button>
        </>
      }
    >
      <canvas ref={canvas} style={{ height: 380 }} aria-label="Reaction–diffusion pattern" />
    </SimFrame>
  )
}
