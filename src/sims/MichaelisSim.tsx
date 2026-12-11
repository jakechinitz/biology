import { useState } from 'react'
import { Slider, Tabs } from '@/shared/ui'
import { michaelisMenten, type Inhibition } from './models'
import { Plot, sample } from './Plot'
import { SimFrame } from './SimFrame'

/** Rate against substrate for an enzyme, with and without an inhibitor. Concentrations in µM, Ki = 1 µM. */
export default function MichaelisSim(props: { caption?: string }) {
  const [vmax, setVmax] = useState(100)
  const [km, setKm] = useState(10)
  const [inhibition, setInhibition] = useState<Inhibition>('competitive')
  const [inhibitor, setInhibitor] = useState(3)
  const apparentKm = inhibition === 'competitive' ? km * (1 + inhibitor) : km
  const apparentVmax = inhibition === 'noncompetitive' ? vmax / (1 + inhibitor) : vmax
  return (
    <SimFrame
      title="Michaelis–Menten kinetics"
      caption={props.caption}
      readout={
        <>
          <span>
            Without inhibitor: V<sub>max</sub> <b>{vmax}</b>, K<sub>m</sub> <b>{km} µM</b>
          </span>
          {inhibition !== 'none' && (
            <span>
              With inhibitor: apparent V<sub>max</sub> <b>{apparentVmax.toPrecision(3)}</b>, apparent K<sub>m</sub> <b>{apparentKm.toPrecision(3)} µM</b>
            </span>
          )}
        </>
      }
      controls={
        <>
          <Tabs
            value={inhibition}
            tabs={[
              { value: 'none', label: 'No inhibitor' },
              { value: 'competitive', label: 'Competitive' },
              { value: 'noncompetitive', label: 'Noncompetitive' },
            ]}
            onChange={setInhibition}
          />
          <Slider label="Vmax (µM/s)" value={vmax} min={10} max={200} step={5} onChange={setVmax} />
          <Slider label="Km" value={km} min={1} max={100} step={1} format={(v) => `${v} µM`} onChange={setKm} />
          {inhibition !== 'none' && (
            <Slider label="Inhibitor [I] / Ki" value={inhibitor} min={0} max={20} step={0.5} format={(v) => `${v}`} onChange={setInhibitor} />
          )}
        </>
      }
    >
      <Plot
        x={{ min: 0, max: 200, label: 'Substrate concentration (µM)' }}
        y={{ min: 0, max: 210, label: 'Rate (µM/s)' }}
        series={[
          { points: sample((s) => michaelisMenten(s, vmax, km), 0, 200), color: 'var(--accent)', label: 'No inhibitor' },
          ...(inhibition === 'none'
            ? []
            : [{ points: sample((s) => michaelisMenten(s, vmax, km, inhibition, inhibitor, 1), 0, 200), color: 'var(--voice)', label: 'With inhibitor' }]),
        ]}
        legend="bottom-right"
        markers={[
          { y: vmax, label: 'Vmax', color: 'var(--accent)' },
          { x: km, label: 'Km', color: 'var(--teal)' },
          ...(inhibition === 'competitive' ? [{ x: apparentKm, label: 'apparent Km', color: 'var(--voice)' }] : []),
        ]}
      />
    </SimFrame>
  )
}
