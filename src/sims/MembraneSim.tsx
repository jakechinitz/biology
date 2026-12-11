import { useState } from 'react'
import { Button, Slider } from '@/shared/ui'
import { goldman, nernst, type IonState } from './physics'
import { SimFrame } from './SimFrame'

type Ion = 'K' | 'Na' | 'Cl'

const IONS: { id: Ion; label: string; valence: number; color: string }[] = [
  { id: 'K', label: 'K⁺', valence: 1, color: 'var(--voice)' },
  { id: 'Na', label: 'Na⁺', valence: 1, color: 'var(--accent)' },
  { id: 'Cl', label: 'Cl⁻', valence: -1, color: 'var(--good)' },
]

/** Typical textbook values for a mammalian neuron at rest. Real cells vary. */
const RESTING: Record<Ion, IonState> = {
  K: { inside: 140, outside: 5, permeability: 1 },
  Na: { inside: 15, outside: 145, permeability: 0.05 },
  Cl: { inside: 10, outside: 110, permeability: 0.45 },
}

/** The ratio of Na⁺ to K⁺ permeability near the peak of an action potential (Na⁺ channels open). */
const SPIKE_NA = 20

/**
 * Set the ion concentrations on each side and how easily each ion crosses, and read the voltage.
 * Each ion's Nernst potential is the voltage at which it would be in balance on its own; the resting
 * potential (Goldman equation) is where the leaks of all three balance out.
 */
export default function MembraneSim(props: { caption?: string }) {
  const [ions, setIons] = useState(RESTING)
  const [celsius, setCelsius] = useState(37)
  const set = (ion: Ion, patch: Partial<IonState>) => setIons((current) => ({ ...current, [ion]: { ...current[ion], ...patch } }))
  const v = goldman(ions, celsius)
  const potentials = IONS.map((ion) => ({ ...ion, e: nernst(ions[ion.id].outside, ions[ion.id].inside, ion.valence, celsius) }))

  return (
    <SimFrame
      title="Ions, gradients and the membrane voltage"
      caption={props.caption}
      readout={
        <>
          <span>
            Resting potential <b>{v.toFixed(1)} mV</b> (inside relative to outside)
          </span>
          {potentials.map((ion) => (
            <span key={ion.id}>
              E<sub>{ion.label}</sub> <b>{ion.e.toFixed(1)} mV</b>
            </span>
          ))}
        </>
      }
      controls={
        <>
          <div className="sim-ions">
            <span className="head">Ion</span>
            <span className="head">Inside (mM)</span>
            <span className="head">Outside (mM)</span>
            <span className="head">Permeability (× K⁺)</span>
            {IONS.map((ion) => (
              <IonRow key={ion.id} label={ion.label} state={ions[ion.id]} fixedPermeability={ion.id === 'K'} onChange={(patch) => set(ion.id, patch)} />
            ))}
          </div>
          <Slider label="Temperature" value={celsius} min={0} max={45} step={1} format={(c) => `${c} °C`} onChange={setCelsius} />
          <Button size="small" onClick={() => setIons(RESTING)}>
            Resting neuron
          </Button>
          <Button size="small" onClick={() => setIons({ ...RESTING, Na: { ...RESTING.Na, permeability: SPIKE_NA } })}>
            Open Na⁺ channels (spike)
          </Button>
        </>
      }
    >
      <Diagram ions={ions} potentials={potentials} v={v} />
    </SimFrame>
  )
}

function IonRow(props: { label: string; state: IonState; fixedPermeability: boolean; onChange: (patch: Partial<IonState>) => void }) {
  // Concentrations on a log scale: 1 to 500 mM.
  const toSlider = (mM: number) => Math.log10(mM)
  const fromSlider = (x: number) => Math.round(10 ** x * 10) / 10
  return (
    <>
      <span>{props.label}</span>
      <label>
        <input type="range" min={0} max={2.7} step={0.01} value={toSlider(props.state.inside)} onChange={(e) => props.onChange({ inside: fromSlider(Number(e.target.value)) })} />
        <span className="muted"> {props.state.inside}</span>
      </label>
      <label>
        <input type="range" min={0} max={2.7} step={0.01} value={toSlider(props.state.outside)} onChange={(e) => props.onChange({ outside: fromSlider(Number(e.target.value)) })} />
        <span className="muted"> {props.state.outside}</span>
      </label>
      <label>
        {props.fixedPermeability ? (
          <span className="muted">1 (reference)</span>
        ) : (
          <>
            <input
              type="range"
              min={-3}
              max={1.5}
              step={0.01}
              value={Math.log10(Math.max(1e-3, props.state.permeability))}
              onChange={(e) => props.onChange({ permeability: Math.round(10 ** Number(e.target.value) * 1000) / 1000 })}
            />
            <span className="muted"> {props.state.permeability}</span>
          </>
        )}
      </label>
    </>
  )
}

/** A membrane between two compartments, dots for ions (more dots = higher concentration), and a voltage scale. */
function Diagram(props: { ions: Record<Ion, IonState>; potentials: { id: Ion; label: string; color: string; e: number }[]; v: number }) {
  const width = 760
  const height = 260
  const membraneX = 300
  const scaleX = 640
  const mvToY = (mv: number) => 130 - Math.max(-120, Math.min(120, mv)) * 0.95
  // Deterministic dot positions, so the picture does not flicker as sliders move.
  const dots = (ion: Ion, side: 'inside' | 'outside', color: string, band: number) => {
    const n = Math.min(60, Math.round(Math.sqrt(props.ions[ion][side]) * 4))
    const x0 = side === 'outside' ? 20 : membraneX + 18
    const w = side === 'outside' ? membraneX - 40 : scaleX - membraneX - 60
    return Array.from({ length: n }, (_, i) => {
      const hx = ((i * 73 + band * 31) % 97) / 97
      const hy = ((i * 41 + band * 17) % 89) / 89
      return <circle key={`${ion}-${side}-${i}`} cx={x0 + hx * w} cy={20 + band * 76 + hy * 60} r={3} fill={color} opacity={0.85} />
    })
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Ions on each side of a membrane and the resulting voltage">
      <text x={20} y={14} fontSize={12} fill="var(--text-muted)">Outside the cell</text>
      <text x={membraneX + 18} y={14} fontSize={12} fill="var(--text-muted)">Inside the cell</text>
      {props.potentials.map((ion, band) => [dots(ion.id, 'outside', ion.color, band), dots(ion.id, 'inside', ion.color, band)])}
      <rect x={membraneX - 6} y={10} width={12} height={height - 20} fill="var(--surface-raised)" stroke="var(--border)" />
      {/* Voltage scale */}
      <line x1={scaleX} y1={mvToY(120)} x2={scaleX} y2={mvToY(-120)} stroke="var(--border)" strokeWidth={2} />
      {[-100, -50, 0, 50, 100].map((mv) => (
        <g key={mv}>
          <line x1={scaleX - 4} x2={scaleX + 4} y1={mvToY(mv)} y2={mvToY(mv)} stroke="var(--border)" />
          <text x={scaleX + 8} y={mvToY(mv) + 4} fontSize={10} fill="var(--text-muted)">
            {mv}
          </text>
        </g>
      ))}
      {props.potentials.map((ion) => (
        <g key={ion.id}>
          <line x1={scaleX - 30} x2={scaleX} y1={mvToY(ion.e)} y2={mvToY(ion.e)} stroke={ion.color} strokeWidth={2} />
          <text x={scaleX - 34} y={mvToY(ion.e) + 4} fontSize={11} textAnchor="end" fill={ion.color}>
            E {ion.label}
          </text>
        </g>
      ))}
      <polygon points={`${scaleX + 2},${mvToY(props.v)} ${scaleX + 18},${mvToY(props.v) - 7} ${scaleX + 18},${mvToY(props.v) + 7}`} fill="var(--text)" />
      <text x={scaleX + 40} y={mvToY(props.v) + 4} fontSize={12} fontWeight={600} fill="var(--text)">
        {props.v.toFixed(0)} mV
      </text>
      <text x={scaleX + 8} y={height - 6} fontSize={10} fill="var(--text-muted)">mV, inside vs outside</text>
    </svg>
  )
}
