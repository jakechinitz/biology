import { useMemo, useState } from 'react'
import { Slider } from '@/shared/ui'
import { hhRest, hhStep } from './models'
import { Plot } from './Plot'
import { SimFrame } from './SimFrame'

const DURATION = 40 // ms
const DT = 0.025

/**
 * The 1952 Hodgkin–Huxley model of the squid giant axon. Two current pulses: the first tests threshold, the
 * second, after a delay, shows the refractory period.
 */
export default function ActionPotentialSim(props: { caption?: string }) {
  const [amplitude, setAmplitude] = useState(10)
  const [width, setWidth] = useState(1)
  const [second, setSecond] = useState(true)
  const [delay, setDelay] = useState(12)
  const trace = useMemo(() => {
    let s = hhRest()
    for (let i = 0; i < 2000; i++) s = hhStep(s, 0, 0.05) // settle
    const out: { t: number; v: number; m: number; h: number; n: number; i: number }[] = []
    for (let t = 0; t <= DURATION; t += DT) {
      const pulse = (start: number) => t >= start && t < start + width
      const current = pulse(2) || (second && pulse(2 + delay)) ? amplitude : 0
      out.push({ t, ...s, i: current })
      s = hhStep(s, current, DT)
    }
    return out
  }, [amplitude, width, second, delay])
  const spikes = countSpikes(trace.map((p) => p.v))
  const peak = Math.max(...trace.map((p) => p.v))

  return (
    <SimFrame
      title="The action potential (Hodgkin–Huxley)"
      caption={props.caption}
      readout={
        <>
          <span>
            Spikes fired <b>{spikes}</b>
          </span>
          <span>
            Peak voltage <b>{peak.toFixed(0)} mV</b>
          </span>
          <span>
            Pulse charge <b>{(amplitude * width).toFixed(1)} nC/cm²</b>
          </span>
        </>
      }
      controls={
        <>
          <Slider label="Pulse strength" value={amplitude} min={0} max={40} step={0.5} format={(v) => `${v} µA/cm²`} onChange={setAmplitude} />
          <Slider label="Pulse length" value={width} min={0.1} max={5} step={0.1} format={(v) => `${v.toFixed(1)} ms`} onChange={setWidth} />
          <label className="sim-check">
            <input type="checkbox" checked={second} onChange={(event) => setSecond(event.target.checked)} /> Second pulse
          </label>
          {second && <Slider label="Delay to second pulse" value={delay} min={2} max={30} step={0.5} format={(v) => `${v} ms`} onChange={setDelay} />}
        </>
      }
    >
      <Plot
        height={250}
        x={{ min: 0, max: DURATION, label: 'Time (ms)' }}
        y={{ min: -90, max: 60, label: 'Membrane voltage (mV)', ticks: [-80, -40, 0, 40] }}
        series={[{ points: trace.map((p) => [p.t, p.v] as [number, number]), color: 'var(--accent)', label: 'Voltage' }]}
        markers={[
          { y: 50, label: 'E_Na +50', color: '#ef6b6b' },
          { y: -77, label: 'E_K −77', color: 'var(--voice)' },
        ]}
      />
      <Plot
        height={190}
        x={{ min: 0, max: DURATION, label: 'Time (ms)' }}
        y={{ min: 0, max: 1, label: 'Gate', ticks: [0, 0.5, 1] }}
        series={[
          { points: trace.map((p) => [p.t, p.m] as [number, number]), color: '#ef6b6b', label: 'm: Na⁺ activation (fast)' },
          { points: trace.map((p) => [p.t, p.h] as [number, number]), color: 'var(--teal)', label: 'h: Na⁺ inactivation' },
          { points: trace.map((p) => [p.t, p.n] as [number, number]), color: 'var(--voice)', label: 'n: K⁺ activation' },
          { points: trace.map((p) => [p.t, p.i / 40] as [number, number]), color: '#9aa3b2', dashed: true, width: 1.4, label: 'stimulus' },
        ]}
      />
    </SimFrame>
  )
}

function countSpikes(v: number[]): number {
  let count = 0
  for (let i = 1; i < v.length; i++) if (v[i - 1] < 0 && v[i] >= 0) count++
  return count
}
