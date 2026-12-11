import { useEffect, useMemo, useRef, useState } from 'react'
import { Slider } from '@/shared/ui'
import { airy, rayleigh } from './models'
import { Plot, sample } from './Plot'
import { prepareCanvas, SimFrame } from './SimFrame'

const FIELD = 1200 // nm across the image

/** Two point sources of light imaged through a lens: each becomes an Airy disk, and close ones merge. */
export default function DiffractionSim(props: { caption?: string }) {
  const [lambda, setLambda] = useState(520)
  const [na, setNa] = useState(1.4)
  const [separation, setSeparation] = useState(250)
  const canvas = useRef<HTMLCanvasElement>(null)
  const limit = rayleigh(lambda, na)
  const intensity = (x: number, y = 0) =>
    airy(Math.hypot(x + separation / 2, y), lambda, na) + airy(Math.hypot(x - separation / 2, y), lambda, na)
  const profile = useMemo(() => sample((x) => intensity(x), -FIELD / 2, FIELD / 2, 300), [lambda, na, separation]) // eslint-disable-line react-hooks/exhaustive-deps
  const peak = Math.max(...profile.map((p) => p[1]))
  const dip = intensity(0) / Math.max(intensity(separation / 2), 1e-9)
  const resolved = separation >= limit

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const context = prepareCanvas(element)
    const { width, height } = element.getBoundingClientRect()
    const cols = 240
    const rows = Math.round((cols * height) / width)
    const image = new ImageData(cols, rows)
    const scale = FIELD / cols
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const value = Math.min(1, intensity((c - cols / 2) * scale, (r - rows / 2) * scale) / peak) ** 0.6
        const i = (r * cols + c) * 4
        image.data[i] = 30 + value * 110
        image.data[i + 1] = 20 + value * 235
        image.data[i + 2] = 20 + value * 120
        image.data[i + 3] = 255
      }
    const off = document.createElement('canvas')
    off.width = cols
    off.height = rows
    off.getContext('2d')!.putImageData(image, 0, 0)
    context.imageSmoothingEnabled = true
    context.drawImage(off, 0, 0, width, height)
  }, [lambda, na, separation, peak]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SimFrame
      title="The diffraction limit"
      caption={props.caption}
      readout={
        <>
          <span>
            Rayleigh limit 0.61λ/NA <b>{limit.toFixed(0)} nm</b>
          </span>
          <span>
            Separation <b>{separation} nm</b> → <b style={{ color: resolved ? 'var(--good)' : 'var(--bad)' }}>{resolved ? 'resolved' : 'not resolved'}</b>
          </span>
          <span>
            Brightness between them <b>{(dip * 100).toFixed(0)}%</b> of a peak
          </span>
        </>
      }
      controls={
        <>
          <Slider label="Wavelength" value={lambda} min={400} max={700} step={5} format={(v) => `${v} nm`} onChange={setLambda} />
          <Slider label="Numerical aperture" value={na} min={0.1} max={1.5} step={0.05} format={(v) => v.toFixed(2)} onChange={setNa} />
          <Slider label="Separation of the two sources" value={separation} min={20} max={1000} step={5} format={(v) => `${v} nm`} onChange={setSeparation} />
        </>
      }
    >
      <canvas ref={canvas} style={{ height: 170 }} aria-label="Image of two point sources" />
      <Plot
        height={220}
        x={{ min: -FIELD / 2, max: FIELD / 2, label: 'Position across the image (nm)' }}
        y={{ min: 0, max: peak * 1.05, label: 'Brightness', ticks: [] }}
        series={[
          { points: sample((x) => airy(Math.abs(x + separation / 2), lambda, na), -FIELD / 2, FIELD / 2, 300), color: '#9aa3b2', dashed: true, width: 1.4, label: 'each source alone' },
          { points: sample((x) => airy(Math.abs(x - separation / 2), lambda, na), -FIELD / 2, FIELD / 2, 300), color: '#9aa3b2', dashed: true, width: 1.4 },
          { points: profile, color: 'var(--accent)', label: 'what the camera sees' },
        ]}
      />
    </SimFrame>
  )
}
