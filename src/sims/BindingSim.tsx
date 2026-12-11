import { useState } from 'react'
import { Slider } from '@/shared/ui'
import { hill, hillSpan } from './models'
import { Plot, sample } from './Plot'
import { SimFrame } from './SimFrame'

const fmtConc = (v: number) => (v >= 1000 ? `${(v / 1000).toPrecision(2)} µM` : v >= 1 ? `${v.toPrecision(2)} nM` : `${(v * 1000).toPrecision(2)} pM`)

/** Occupancy against ligand concentration on a log axis, with a reference n = 1 curve and the 10-90% span. */
export default function BindingSim(props: { caption?: string }) {
  const [logKd, setLogKd] = useState(1) // log10 of Kd in nM
  const [n, setN] = useState(1)
  const kd = 10 ** logKd
  const low = kd * Math.pow(1 / 9, 1 / n)
  const high = kd * Math.pow(9, 1 / n)
  return (
    <SimFrame
      title="Binding curves and cooperativity"
      caption={props.caption}
      readout={
        <>
          <span>
            K<sub>d</sub> <b>{fmtConc(kd)}</b>
          </span>
          <span>
            Hill coefficient <b>{n.toFixed(1)}</b>
          </span>
          <span>
            10% → 90% bound needs <b>{hillSpan(n).toPrecision(2)}×</b> more ligand
          </span>
        </>
      }
      controls={
        <>
          <Slider label="Dissociation constant Kd" value={logKd} min={-2} max={4} step={0.1} format={(v) => fmtConc(10 ** v)} onChange={setLogKd} />
          <Slider label="Hill coefficient n" value={n} min={0.5} max={6} step={0.1} format={(v) => v.toFixed(1)} onChange={setN} />
        </>
      }
    >
      <Plot
        x={{ min: 1e-3, max: 1e5, log: true, label: 'Ligand concentration (nM, log scale)' }}
        y={{ min: 0, max: 1, label: 'Fraction bound', ticks: [0, 0.1, 0.5, 0.9, 1] }}
        series={[
          { points: sample((c) => hill(c, kd, 1), 1e-3, 1e5, 240, true), color: '#9aa3b2', dashed: true, label: 'n = 1 (no cooperativity)' },
          { points: sample((c) => hill(c, kd, n), 1e-3, 1e5, 240, true), color: 'var(--accent)', label: `n = ${n.toFixed(1)}` },
        ]}
        legend="bottom-right"
        markers={[
          { x: kd, label: 'Kd: half bound', color: 'var(--teal)', row: 1 },
          { x: low, label: '10%', color: 'var(--voice)' },
          { x: high, label: '90%', color: 'var(--voice)', row: 2 },
        ]}
      />
    </SimFrame>
  )
}
