import { useState, type ReactNode } from 'react'
import type { CheckFigure } from '../types'

const teal = 'var(--teal)'
const blue = 'var(--voice)'
const gold = 'var(--accent)'
const grey = 'var(--text-muted)'
const indices = (n: number) => Array.from({ length: n }, (_, i) => i)

/** All geometry is schematic. The caption gives the same comparison without relying on colour or sight. */
function Diagram(props: {
  children: ReactNode
  description: string
  control?: { label: string; value: number; max: number; change: (value: number) => void }
}) {
  const c = props.control
  return (
    <figure>
      <svg aria-hidden="true" viewBox="0 0 340 146">{props.children}</svg>
      <figcaption>
        {c && (
          <label>
            {c.label}
            <input type="range" min={0} max={c.max} value={c.value}
              onChange={(event) => c.change(event.currentTarget.valueAsNumber)} />
          </label>
        )}
        <div aria-live="polite">{props.description}</div>
      </figcaption>
    </figure>
  )
}

export function CheckDiagram({ figure }: { figure: CheckFigure }) {
  const [value, change] = useState(0)
  const control = (label: string, max: number) => ({ label, value, max, change })
  if (typeof figure === 'object') {
    const { placebo, treated } = figure
    return (
      <Diagram description={`CLARITY-AD · Mean worsening over 18 months was ${placebo} points on placebo and ${treated} on lecanemab. The gap was ${(placebo - treated).toFixed(2)} points.`}>
        <text x="12" y="15">Change in CDR-SB points → worse</text>
        {[placebo, treated].map((v, i) => (
          <g key={i} transform={`translate(12 ${38 + i * 46})`}>
            <text y="1">{i ? 'Lecanemab' : 'Placebo'}</text>
            <rect y="7" width={v * 150} height="14" fill={i ? teal : grey} rx="2" />
            <text x={v * 150 + 7} y="18">+{v}</text>
          </g>
        ))}
        <path d="M12 117H312" stroke={grey} />
        {[0, 1, 2].map(n => <text key={n} textAnchor="middle" x={12 + 150 * n} y="134">{n}</text>)}
      </Diagram>
    )
  }
  switch (figure) {
    case 'sarcomere': {
      const inset = 20 + value * 4
      return (
        <Diagram control={control('Shortening', 10)}
          description={`Schematic side view. Z discs ${300 - value * 8} drawing units apart. A band 180 units. H zone ${100 - value * 8} units.`}>
          <g textAnchor="middle">
            <text x="170" y="14">A band · thick filament</text>
            <path d="M80 29V23H260V29" stroke={gold} fill="none" />
            <path d="M80 72H260" stroke={gold} strokeWidth="12" />
            {[-1, 1].map(side => (
              <g key={side} transform={`translate(${170 + side * (170 - inset)} 0)`}>
                <text y="36">Z</text>
                <path d="M0 42V102" stroke={grey} strokeWidth="6" />
                {[53, 91].map(y => <line key={y} y1={y} y2={y} x2={-100 * side} stroke={teal} strokeWidth="6" />)}
              </g>
            ))}
            <path d={`M${inset + 100} 102v7H${240 - inset}v-7`} stroke={teal} fill="none" />
            <text x="170" y="124">H zone</text>
            <text x="170" y="141" fill={teal}>Thin filaments slide inwards</text>
          </g>
        </Diagram>
      )
    }
    case 'treadmill':
      return (
        <Diagram control={control('Exchanges at the ends', 5)}
          description={`Each row has nine subunits. ${value < 5 ? `The marked one is now number ${5 - value} from the minus end.` : 'The marked one has left the filament.'}`}>
          {[0, value].map((offset, row) => (
            <g key={row} transform={`translate(0 ${41 + row * 68})`}>
              <text x="14" y="-20">{row ? 'After ' + value + (value === 1 ? ' exchange' : ' exchanges') : 'Start'}</text>
              <text x="14" y="4">−</text><text x="317" y="4">+</text>
              {indices(9).map(i => (
                <g key={i} transform={`translate(${42 + i * 32} 0)`}>
                  <circle r="14" fill={i + offset === 4 ? gold : i + offset > 8 ? teal : grey} />
                  <text y="4" textAnchor="middle" fill="var(--bg)">{i + offset === 4 ? '★' : i + offset + 1}</text>
                </g>
              ))}
            </g>
          ))}
          <text x="170" y="143" textAnchor="middle">Rows aligned at their ends</text>
        </Diagram>
      )
    case 'gradient':
    case 'cable': {
      const gradient = figure === 'gradient'
      const amplitude = gradient ? 1 + value / 10 : 1
      const shift = Math.log(amplitude)
      const y = (x: number) => 114 - (gradient ? 50 : 93) * amplitude * Math.exp(-x)
      const x = (n: number) => 22 + n * 94
      const mark = value / 10
      return (
        <Diagram control={gradient ? control('Source strength', 10) : control('Distance along the cable', 30)}
          description={gradient
            ? `Model tissue · Source ×${amplitude.toFixed(1)}. Boundaries at ${(0.7 + shift).toFixed(2)} and ${(1.7 + shift).toFixed(2)} decay lengths. White stripe width 1.00.`
            : `At ${mark.toFixed(1)} length constants, ${(100 * Math.exp(-mark)).toFixed(1)}% of the starting voltage change remains.`}>
          <path d="M22 12V114H304" fill="none" stroke={grey} />
          <text x="313" textAnchor="end" y="16">{gradient ? 'Signal' : 'Voltage change'}</text>
          <polyline fill="none" stroke={teal} strokeWidth="3"
            points={indices(91).map(i => x(i / 30) + ',' + y(i / 30)).join(' ')} />
          {gradient ? (
            <>
              {[0.7, 1.7].map(n => (
                <path key={n} d={`M22 ${y(n + shift)}H${x(n + shift)}V116`} stroke={grey} strokeDasharray="4 3" fill="none" />
              ))}
              <rect x="22" y="116" width={94 * (0.7 + shift)} height="10" fill={blue} />
              <rect x={x(0.7 + shift)} y="116" width="94" height="10" fill="white" />
              <rect x={x(1.7 + shift)} y="116" width={94 * (1.3 - shift)} height="10" fill="var(--bad)" />
            </>
          ) : (
            <>
              <path d={`M${x(mark)} 114V${y(mark)}`} stroke={gold} />
              <circle cx={x(mark)} cy={y(mark)} r="5" fill={gold} />
            </>
          )}
          {indices(4).map(n => <text key={n} x={x(n)} y="141" textAnchor="middle">{n}λ</text>)}
        </Diagram>
      )
    }
    case 'spikes':
      return (
        <Diagram control={control('Delay the second burst', 12)}
          description="Illustrative recordings. Each row has five spikes in the same time window. The lower burst moves later as the delay increases.">
          {[0, 20 + value * 12].map((offset, i) => (
            <g key={i} transform={`translate(0 ${53 + 58 * i})`}>
              <text x="4" y="-10">{i ? 'B' : 'A'}</text>
              <path d="M24 0H324" stroke={grey} />
              {[38, 54, 68, 86, 105].map(t =>
                <path key={t} d={`M${t + offset} 0v-36`} strokeWidth="3" stroke={i ? gold : teal} />)}
            </g>
          ))}
          <text x="170" y="136" textAnchor="middle">Time →</text>
        </Diagram>
      )
    case 'counts':
      return (
        <Diagram control={control('Redistribute the messages', 3)}
          description={`Illustrative counts. Four cells have ${3 + value}, ${3 - value}, ${3 + value} and ${3 - value} messages. Total 12, mean 3.`}>
          {indices(4).map(i => {
            const count = 3 + (i % 2 ? -value : value)
            return (
              <g key={i} transform={`translate(${50 + 80 * i} 64)`}>
                <circle r="36" stroke={teal} strokeWidth="2" fill="var(--surface-raised)" />
                {indices(count).map(n =>
                  <circle key={n} cx={18 * ((n % 3) - 1)} cy={n < 3 ? -10 : 10} r="5" fill={gold} />)}
                <text y="58" textAnchor="middle">{count}</text>
              </g>
            )
          })}
          <text x="170" y="142" textAnchor="middle">Messages per cell</text>
        </Diagram>
      )
    case 'neighbours':
      return (
        <Diagram description="Two model tissues, each with twelve circles and twelve squares. The types share one boundary on the left and alternate on the right.">
          {[false, true].map((mixed, k) => (
            <g key={k} transform={`translate(${25 + k * 170} 26)`}>
              {indices(24).map(i => {
                const col = i % 6
                const row = Math.floor(i / 6)
                return (
                  <g key={i} transform={`translate(${24 * col} ${24 * row})`}>
                    {(mixed ? (row + col) % 2 : col < 3)
                      ? <circle r="10" fill={teal} />
                      : <rect x="-9" y="-9" width="18" height="18" rx="2" fill={gold} />}
                  </g>
                )
              })}
              <text x="60" y="105" textAnchor="middle">{mixed ? 'Mixed' : 'Separate regions'}</text>
            </g>
          ))}
        </Diagram>
      )
    case 'risk': {
      const baseline = (value + 1) * 20
      const treated = baseline * 0.8
      return (
        <Diagram control={control('Untreated risk over the same period', 9)}
          description={`Hypothetical 20% relative reduction. ${baseline} − ${treated} = ${baseline - treated} fewer events per 1,000 people.`}>
          {[baseline, treated].map((n, i) => (
            <g key={i} transform={`translate(12 ${23 + i * 53})`}>
              <text>{i ? 'Treated' : 'Untreated'} · {n} per 1,000</text>
              <rect y="9" width={n * 1.5} height="18" fill={i ? teal : grey} rx="2" />
            </g>
          ))}
          <path d="M12 116H312" stroke={grey} />
          {[0, 100, 200].map(n => <text key={n} x={12 + 1.5 * n} y="134" textAnchor="middle">{n}</text>)}
        </Diagram>
      )
    }
  }
}
