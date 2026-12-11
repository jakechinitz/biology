import type { ReactNode } from 'react'
import { Markdown } from '@/shared/markdown/Markdown'
import './sims.css'

/** The frame every simulation sits in: a title, the drawing, the controls, and a caption. */
export function SimFrame(props: { title: string; caption?: string; controls: ReactNode; readout?: ReactNode; children: ReactNode }) {
  return (
    <figure className="sim">
      <div className="sim__head">
        <span className="sim__badge">Simulation</span>
        <span className="sim__title">{props.title}</span>
      </div>
      <div className="sim__stage">{props.children}</div>
      {props.readout && <div className="sim__readout">{props.readout}</div>}
      <div className="sim__controls">{props.controls}</div>
      {props.caption && (
        <figcaption className="sim__caption">
          <Markdown>{props.caption}</Markdown>
        </figcaption>
      )}
    </figure>
  )
}

/** Runs `step(dtSeconds)` every animation frame while `running`, and stops on unmount. */
export function startLoop(step: (dt: number) => void): () => void {
  let last = performance.now()
  let frame = requestAnimationFrame(function tick(now) {
    step(Math.min(0.05, (now - last) / 1000))
    last = now
    frame = requestAnimationFrame(tick)
  })
  return () => cancelAnimationFrame(frame)
}

/** Sets a canvas's backing size to its CSS size times the device pixel ratio, and returns a ready context. */
export function prepareCanvas(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ratio = window.devicePixelRatio || 1
  const { width, height } = canvas.getBoundingClientRect()
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
  }
  const context = canvas.getContext('2d')!
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  return context
}

/** Reads a CSS custom property, so canvases use the same colours as the rest of the app. */
export function cssColor(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || '#888'
}
