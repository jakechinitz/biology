import { describe, expect, it } from 'vitest'
import { createRng } from '@/course/rng'
import { gaussian, goldman, nernst, thermalVoltage, upperFraction } from './physics'

describe('membrane physics', () => {
  it('kT/e is about 26.7 mV at 37 °C', () => {
    expect(thermalVoltage(37)).toBeCloseTo(26.73, 1)
  })

  it('gives textbook Nernst potentials', () => {
    expect(nernst(5, 140, 1, 37)).toBeCloseTo(-89.1, 0) // K+
    expect(nernst(145, 15, 1, 37)).toBeCloseTo(60.6, 0) // Na+
    expect(nernst(110, 10, -1, 37)).toBeCloseTo(-64.1, 0) // Cl−
  })

  it('gives a resting potential between the K+ and Na+ Nernst potentials', () => {
    const v = goldman(
      {
        K: { inside: 140, outside: 5, permeability: 1 },
        Na: { inside: 15, outside: 145, permeability: 0.05 },
        Cl: { inside: 10, outside: 110, permeability: 0.45 },
      },
      37,
    )
    expect(v).toBeCloseTo(-64.9, 0)
  })

  it('reduces to Nernst when only one ion can cross', () => {
    const v = goldman(
      {
        K: { inside: 140, outside: 5, permeability: 1 },
        Na: { inside: 15, outside: 145, permeability: 0 },
        Cl: { inside: 10, outside: 110, permeability: 0 },
      },
      37,
    )
    expect(v).toBeCloseTo(nernst(5, 140, 1, 37), 6)
  })
})

describe('Boltzmann', () => {
  it('splits evenly with no gap and empties the upper state for big gaps', () => {
    expect(upperFraction(0, 1)).toBe(0.5)
    expect(upperFraction(20, 1)).toBeLessThan(1e-8)
  })
})

describe('gaussian', () => {
  it('has mean near 0 and variance near 1', () => {
    const rng = createRng(3)
    const xs = Array.from({ length: 20000 }, () => gaussian(rng.next))
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length
    const variance = xs.reduce((a, b) => a + (b - mean) ** 2, 0) / xs.length
    expect(Math.abs(mean)).toBeLessThan(0.03)
    expect(Math.abs(variance - 1)).toBeLessThan(0.05)
  })
})
