import type { ReactNode } from 'react'

export interface Series {
  points: [number, number][]
  color: string
  dashed?: boolean
  width?: number
  label?: string
}

export interface Marker {
  x?: number
  y?: number
  label?: string
  color?: string
  /** Label line for a vertical marker (0 = top), so labels of close markers don't collide. */
  row?: number
}

/**
 * A small SVG line chart for simulations: linear or log x axis, fixed y range, labelled ticks, optional vertical
 * or horizontal marker lines. Drawn in the dark sim stage colours.
 */
export function Plot(props: {
  width?: number
  height?: number
  x: { min: number; max: number; log?: boolean; label: string; ticks?: number[]; format?: (v: number) => string }
  y: { min: number; max: number; label: string; ticks?: number[]; format?: (v: number) => string }
  series: Series[]
  markers?: Marker[]
  legend?: 'top-left' | 'bottom-right'
  children?: ReactNode
}) {
  const W = props.width ?? 760
  const H = props.height ?? 300
  const pad = { left: 62, right: 18, top: 16, bottom: 44 }
  const tx = (v: number) => {
    const { min, max, log } = props.x
    const f = log ? (Math.log10(v) - Math.log10(min)) / (Math.log10(max) - Math.log10(min)) : (v - min) / (max - min)
    return pad.left + f * (W - pad.left - pad.right)
  }
  const ty = (v: number) => {
    const { min, max } = props.y
    const f = (v - min) / (max - min)
    return H - pad.bottom - f * (H - pad.top - pad.bottom)
  }
  const clampY = (v: number) => Math.min(props.y.max, Math.max(props.y.min, v))
  const xTicks = props.x.ticks ?? defaultTicks(props.x.min, props.x.max, props.x.log)
  const yTicks = props.y.ticks ?? defaultTicks(props.y.min, props.y.max, false)
  const fx = props.x.format ?? short
  const fy = props.y.format ?? short
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${props.y.label} against ${props.x.label}`}>
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={pad.left} x2={W - pad.right} y1={ty(v)} y2={ty(v)} stroke="#ffffff" strokeOpacity={0.07} />
          <text x={pad.left - 8} y={ty(v) + 4} fontSize={11} textAnchor="end" fill="#9aa3b2">
            {fy(v)}
          </text>
        </g>
      ))}
      {xTicks.map((v) => (
        <g key={`x${v}`}>
          <line x1={tx(v)} x2={tx(v)} y1={pad.top} y2={H - pad.bottom} stroke="#ffffff" strokeOpacity={0.07} />
          <text x={tx(v)} y={H - pad.bottom + 16} fontSize={11} textAnchor="middle" fill="#9aa3b2">
            {fx(v)}
          </text>
        </g>
      ))}
      <text x={(pad.left + W - pad.right) / 2} y={H - 6} fontSize={12} textAnchor="middle" fill="#c9d1dc">
        {props.x.label}
      </text>
      <text x={14} y={(pad.top + H - pad.bottom) / 2} fontSize={12} textAnchor="middle" fill="#c9d1dc" transform={`rotate(-90 14 ${(pad.top + H - pad.bottom) / 2})`}>
        {props.y.label}
      </text>
      {(props.markers ?? []).map((m, i) =>
        m.x !== undefined ? (
          <g key={`m${i}`}>
            <line x1={tx(m.x)} x2={tx(m.x)} y1={pad.top} y2={H - pad.bottom} stroke={m.color ?? '#9aa3b2'} strokeDasharray="4 4" />
            {m.label && (
              <text x={tx(m.x) + 4} y={pad.top + 12 + (m.row ?? 0) * 14} fontSize={11} fill={m.color ?? '#9aa3b2'}>
                {m.label}
              </text>
            )}
          </g>
        ) : m.y !== undefined ? (
          <g key={`m${i}`}>
            <line x1={pad.left} x2={W - pad.right} y1={ty(m.y)} y2={ty(m.y)} stroke={m.color ?? '#9aa3b2'} strokeDasharray="4 4" />
            {m.label && (
              <text x={W - pad.right - 4} y={ty(m.y) - 5} fontSize={11} textAnchor="end" fill={m.color ?? '#9aa3b2'}>
                {m.label}
              </text>
            )}
          </g>
        ) : null,
      )}
      {props.series.map((s, i) => (
        <polyline
          key={i}
          fill="none"
          stroke={s.color}
          strokeWidth={s.width ?? 2.2}
          strokeDasharray={s.dashed ? '6 5' : undefined}
          strokeLinejoin="round"
          points={s.points
            .filter(([x, y]) => Number.isFinite(x) && Number.isFinite(y) && (!props.x.log || x > 0))
            .map(([x, y]) => `${tx(x).toFixed(1)},${ty(clampY(y)).toFixed(1)}`)
            .join(' ')}
        />
      ))}
      {props.legend === 'bottom-right' ? (
        <Legend series={props.series} x={W - pad.right - 240} y={H - pad.bottom - 12 - (props.series.filter((s) => s.label).length - 1) * 17} />
      ) : (
        <Legend series={props.series} x={pad.left + 10} y={pad.top + 10} />
      )}
      {props.children}
    </svg>
  )
}

function Legend(props: { series: Series[]; x: number; y: number }) {
  const labelled = props.series.filter((s) => s.label)
  return (
    <g>
      {labelled.map((s, i) => (
        <g key={i} transform={`translate(${props.x}, ${props.y + i * 17})`}>
          <line x1={0} x2={18} y1={0} y2={0} stroke={s.color} strokeWidth={2.4} strokeDasharray={s.dashed ? '5 4' : undefined} />
          <text x={24} y={4} fontSize={11} fill="#c9d1dc">
            {s.label}
          </text>
        </g>
      ))}
    </g>
  )
}

function defaultTicks(min: number, max: number, log?: boolean): number[] {
  if (log) {
    const out: number[] = []
    for (let e = Math.ceil(Math.log10(min)); e <= Math.floor(Math.log10(max)); e++) out.push(10 ** e)
    return out
  }
  const span = max - min
  const raw = span / 5
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => span / s <= 6) ?? raw
  const out: number[] = []
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) out.push(Number(v.toPrecision(10)))
  return out
}

function short(v: number): string {
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a >= 1e4 || a < 1e-2) return v.toExponential(0).replace('e+', 'e')
  return Number(v.toPrecision(3)).toString()
}

/** Sample f over [min, max] (log-spaced when log is true). */
export function sample(f: (x: number) => number, min: number, max: number, count = 200, log = false): [number, number][] {
  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1)
    const x = log ? 10 ** (Math.log10(min) + t * (Math.log10(max) - Math.log10(min))) : min + t * (max - min)
    return [x, f(x)] as [number, number]
  })
}
