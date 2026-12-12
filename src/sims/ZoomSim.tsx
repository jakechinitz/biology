import { useState } from 'react'
import { Slider } from '@/shared/ui'
import { SimFrame } from './SimFrame'

interface Thing {
  name: string
  /** Size in metres (the longest dimension). */
  size: number
  shape: 'circle' | 'rod' | 'disc'
  color: string
  note: string
}

// Sizes from the Level 0 "Sizes in biology" topic and its sources (Cell Biology by the Numbers, BioNumbers).
const THINGS: Thing[] = [
  { name: 'Human egg cell', size: 120e-6, shape: 'circle', color: '#e5c07b', note: 'one of the largest human cells' },
  { name: 'Human cell (HeLa, spread on a dish)', size: 20e-6, shape: 'circle', color: '#61afef', note: 'a typical cell of the kind we are made of' },
  { name: 'Red blood cell', size: 7.5e-6, shape: 'disc', color: '#e06c75', note: 'carries oxygen in your blood' },
  { name: 'E. coli bacterium', size: 2e-6, shape: 'rod', color: '#98c379', note: 'a whole living cell, about 2 µm long' },
  { name: 'Virus', size: 100e-9, shape: 'circle', color: '#c678dd', note: 'genes in a protein shell; not a cell' },
  { name: 'Ribosome', size: 25e-9, shape: 'circle', color: '#d19a66', note: 'the machine that builds proteins' },
  { name: 'Protein', size: 5e-9, shape: 'circle', color: '#56b6c2', note: 'a typical protein machine' },
  { name: 'Glucose molecule', size: 1e-9, shape: 'circle', color: '#e5c07b', note: 'a sugar: fuel' },
  { name: 'Water molecule', size: 0.3e-9, shape: 'circle', color: '#61afef', note: 'three atoms' },
  { name: 'Atom (C–C bond length)', size: 0.15e-9, shape: 'circle', color: '#abb2bf', note: 'the smallest rung' },
]

const W = 760
const H = 420

function formatLength(metres: number): string {
  if (metres >= 1e-3) return `${+(metres * 1e3).toPrecision(2)} mm`
  if (metres >= 1e-6) return `${+(metres * 1e6).toPrecision(2)} µm`
  if (metres >= 1e-9) return `${+(metres * 1e9).toPrecision(2)} nm`
  return `${+(metres * 1e12).toPrecision(2)} pm`
}

/** A powers-of-ten zoom: every object is drawn at its true size relative to the others, centred on top of each other. */
export default function ZoomSim(props: { caption?: string }) {
  const [zoom, setZoom] = useState(-4) // log10 of the field width in metres
  const field = 10 ** zoom
  const pxPerMetre = W / field
  const visible = THINGS.filter((t) => t.size * pxPerMetre > 6 && t.size * pxPerMetre < W * 6)
  // A scale bar of a round length about a fifth of the view.
  const barMetres = 10 ** Math.floor(Math.log10(field / 4))
  const barPx = barMetres * pxPerMetre
  const cx = W / 2
  const cy = H / 2 + 10

  return (
    <SimFrame
      title="Zoom from a cell to an atom"
      caption={props.caption}
      readout={
        <>
          <span>
            Width of view <b>{formatLength(field)}</b>
          </span>
          <span>
            In view: <b>{visible.map((t) => t.name.split(' (')[0]).join(', ') || 'nothing at this scale'}</b>
          </span>
        </>
      }
      controls={
        <Slider
          label="Zoom"
          value={-zoom}
          min={2.5}
          max={9.8}
          step={0.05}
          format={() => formatLength(field)}
          onChange={(v) => setZoom(-v)}
        />
      }
    >
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Objects drawn to scale">
        <rect x={0} y={0} width={W} height={H} fill="#0b0d11" />
        {THINGS.map((t) => {
          const px = t.size * pxPerMetre
          if (px < 0.5 || px > W * 40) return null
          const r = px / 2
          const labelled = px > 24 && px < W * 1.6
          const labelY = Math.max(18, cy - (t.shape === 'rod' ? r / 2 : r) - 8)
          return (
            <g key={t.name} opacity={px < 6 ? 0.5 : 1}>
              {t.shape === 'rod' ? (
                <rect x={cx - r} y={cy - r / 4} width={px} height={r / 2} rx={r / 4} fill="none" stroke={t.color} strokeWidth={2} />
              ) : t.shape === 'disc' ? (
                <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.92} fill="none" stroke={t.color} strokeWidth={2} />
              ) : (
                <circle cx={cx} cy={cy} r={Math.max(r, 0.6)} fill={px < 6 ? t.color : 'none'} stroke={t.color} strokeWidth={2} />
              )}
              {labelled && (
                <text x={cx} y={labelY} textAnchor="middle" fontSize={13} fill={t.color}>
                  {t.name}: {formatLength(t.size)} · {t.note}
                </text>
              )}
            </g>
          )
        })}
        <g transform={`translate(24, ${H - 28})`}>
          <line x1={0} x2={barPx} y1={0} y2={0} stroke="#e6e6e6" strokeWidth={3} />
          <text x={0} y={-8} fontSize={12} fill="#e6e6e6">
            {formatLength(barMetres)}
          </text>
        </g>
      </svg>
    </SimFrame>
  )
}
