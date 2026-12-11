import { useEffect, useRef, useState } from 'react'
import { Button, Slider } from '@/shared/ui'
import { cssColor, prepareCanvas, SimFrame, startLoop } from './SimFrame'

const WIDTH = 600 // µm
const HEIGHT = 300 // µm
const COUNT = 80
const SPEED = 25 // µm/s, a typical E. coli run speed
const BASE_TUMBLE = 1 // per second: runs last about a second

interface Cell {
  x: number
  y: number
  angle: number
  remembered: number // attractant level the cell sensed about a second ago
}

/**
 * Run-and-tumble swimmers in an attractant that rises to the right. With chemotaxis on, a cell that finds the level
 * rising since a second ago tumbles less often, so runs up the gradient last longer. A cell never measures the
 * gradient across its body; it compares now with the recent past.
 */
export default function ChemotaxisSim(props: { caption?: string }) {
  const [on, setOn] = useState(true)
  const [gain, setGain] = useState(0.8)
  const [speedUp, setSpeedUp] = useState(4)
  const canvas = useRef<HTMLCanvasElement>(null)
  const cells = useRef<Cell[]>([])
  const settings = useRef({ on, gain, speedUp })
  settings.current = { on, gain, speedUp }
  const [stats, setStats] = useState({ right: 0.5, meanX: WIDTH / 2, time: 0 })

  const reset = () => {
    cells.current = Array.from({ length: COUNT }, () => ({ x: WIDTH / 2 + (Math.random() - 0.5) * 40, y: Math.random() * HEIGHT, angle: Math.random() * 2 * Math.PI, remembered: 0.5 }))
    time.current = 0
  }
  const time = useRef(0)

  useEffect(() => {
    reset()
    let frames = 0
    return startLoop((wall) => {
      const { on: chemotaxis, gain: g, speedUp: k } = settings.current
      const dt = wall * k
      time.current += dt
      for (const c of cells.current) {
        const level = c.x / WIDTH
        const change = level - c.remembered
        c.remembered += (level - c.remembered) * Math.min(1, dt) // memory of about a second
        const rate = chemotaxis ? BASE_TUMBLE * Math.max(0.1, 1 - (g * change * WIDTH) / (SPEED * 1)) : BASE_TUMBLE
        if (Math.random() < rate * dt) c.angle = Math.random() * 2 * Math.PI
        c.x += Math.cos(c.angle) * SPEED * dt
        c.y += Math.sin(c.angle) * SPEED * dt
        if (c.x < 0 || c.x > WIDTH) (c.angle = Math.PI - c.angle), (c.x = Math.min(WIDTH, Math.max(0, c.x)))
        if (c.y < 0 || c.y > HEIGHT) (c.angle = -c.angle), (c.y = Math.min(HEIGHT, Math.max(0, c.y)))
      }
      draw()
      if (++frames % 10 === 0) {
        const xs = cells.current.map((c) => c.x)
        setStats({ right: xs.filter((x) => x > WIDTH / 2).length / COUNT, meanX: xs.reduce((a, b) => a + b, 0) / COUNT, time: time.current })
      }
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const draw = () => {
    const element = canvas.current
    if (!element) return
    const context = prepareCanvas(element)
    const { width, height } = element.getBoundingClientRect()
    const gradient = context.createLinearGradient(0, 0, width, 0)
    gradient.addColorStop(0, '#0b0d11')
    gradient.addColorStop(1, '#2d2410')
    context.fillStyle = gradient
    context.fillRect(0, 0, width, height)
    const sx = width / WIDTH
    const sy = height / HEIGHT
    context.strokeStyle = cssColor('--accent')
    context.lineWidth = 2
    for (const c of cells.current) {
      context.beginPath()
      context.moveTo(c.x * sx - Math.cos(c.angle) * 5, c.y * sy - Math.sin(c.angle) * 5)
      context.lineTo(c.x * sx + Math.cos(c.angle) * 5, c.y * sy + Math.sin(c.angle) * 5)
      context.stroke()
    }
    context.fillStyle = '#9aa3b2'
    context.font = '12px system-ui'
    context.fillText('less attractant', 8, height - 8)
    context.textAlign = 'right'
    context.fillText('more attractant →', width - 8, height - 8)
    context.textAlign = 'left'
  }

  return (
    <SimFrame
      title="Chemotaxis: run and tumble"
      caption={props.caption}
      readout={
        <>
          <span>
            Time <b>{stats.time.toFixed(0)} s</b>
          </span>
          <span>
            In the richer half <b>{(stats.right * 100).toFixed(0)}%</b>
          </span>
          <span>
            Mean position <b>{stats.meanX.toFixed(0)} µm</b> of {WIDTH}
          </span>
        </>
      }
      controls={
        <>
          <label className="sim-check">
            <input type="checkbox" checked={on} onChange={(event) => setOn(event.target.checked)} /> Chemotaxis (tumble less when things improve)
          </label>
          <Slider label="Response strength" value={gain} min={0} max={2} step={0.1} format={(v) => v.toFixed(1)} onChange={setGain} />
          <Slider label="Speed" value={speedUp} min={1} max={10} step={1} format={(v) => `${v}× real time`} onChange={setSpeedUp} />
          <Button size="small" onClick={reset}>
            Restart from the middle
          </Button>
        </>
      }
    >
      <canvas ref={canvas} style={{ height: 300 }} aria-label="Bacteria swimming in a gradient" />
    </SimFrame>
  )
}
