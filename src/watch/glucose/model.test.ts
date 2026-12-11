import { describe, expect, it } from 'vitest'
import { AEROBIC, ANAEROBIC, ENTITIES } from './model'

describe('glucose pathway', () => {
  it('ends aerobic respiration with the textbook totals', () => {
    const end = AEROBIC.at(-1)!.counters
    expect(end.atp).toBe(32)
    expect(end.co2).toBe(6)
    expect(end.o2).toBe(6) // C6H12O6 + 6 O2 → 6 CO2 + 6 H2O
  })

  it('pumps 112 protons, about 4 per ATP made by the synthase', () => {
    const etc = AEROBIC.find((step) => step.id === 'etc')!.counters
    const before = AEROBIC.find((step) => step.id === 'krebs')!.counters
    expect(etc.protons).toBe(before.nadh * 10 + before.fadh2 * 6)
    const synthase = AEROBIC.find((step) => step.id === 'synthase')!.counters
    expect((synthase.atp - etc.atp) * 4).toBe(etc.protons)
  })

  it('makes 10 NADH and 2 FADH2 before the chain', () => {
    const krebs = AEROBIC.find((step) => step.id === 'krebs')!.counters
    expect(krebs.nadh).toBe(10)
    expect(krebs.fadh2).toBe(2)
  })

  it('nets only 2 ATP without oxygen, and releases no CO2', () => {
    const end = ANAEROBIC.at(-1)!.counters
    expect(end.atp).toBe(2)
    expect(end.co2).toBe(0)
    expect(end.lactate).toBe(2)
  })

  it('places every entity explicitly at every step', () => {
    for (const step of [...AEROBIC, ...ANAEROBIC]) {
      for (const id of ENTITIES) expect(step.positions).toHaveProperty(id)
    }
  })

  it('accounts for all six carbons once they have left', () => {
    const end = AEROBIC.at(-1)!
    const carbons = Object.entries(end.positions).filter(([id, point]) => id.startsWith('c') && point)
    expect(carbons).toHaveLength(6)
  })
})
