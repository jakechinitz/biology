import { describe, expect, it } from 'vitest'
import { airy, besselJ1, circuitRates, halfTime, hhRest, hhStep, hill, hillSpan, michaelisMenten, rayleigh, rk4 } from './models'

describe('binding and enzymes', () => {
  it('is half bound at Kd for any Hill coefficient', () => {
    expect(hill(5, 5, 1)).toBeCloseTo(0.5)
    expect(hill(5, 5, 4)).toBeCloseTo(0.5)
  })
  it('needs 81-fold more ligand to go from 10% to 90% when n = 1', () => {
    expect(hillSpan(1)).toBeCloseTo(81)
    expect(hill(9, 1, 1)).toBeCloseTo(0.9)
    expect(hill(1 / 9, 1, 1)).toBeCloseTo(0.1)
  })
  it('gives half of Vmax at Km, and inhibitors behave as expected', () => {
    expect(michaelisMenten(2, 10, 2)).toBeCloseTo(5)
    // Competitive: at saturating substrate the full Vmax comes back.
    expect(michaelisMenten(1e6, 10, 2, 'competitive', 5, 1)).toBeCloseTo(10, 2)
    // Noncompetitive: Vmax divided by (1 + I/Ki), Km unchanged.
    expect(michaelisMenten(1e6, 10, 2, 'noncompetitive', 1, 1)).toBeCloseTo(5, 2)
    expect(michaelisMenten(2, 10, 2, 'noncompetitive', 1, 1)).toBeCloseTo(2.5)
  })
})

function integrate(mode: Parameters<typeof circuitRates>[0], x0: number[], beta: number, n: number, tEnd: number, dt = 0.01) {
  let x = x0
  const times = [0]
  const values = [x0[0]]
  for (let t = dt; t <= tEnd + 1e-9; t += dt) {
    x = rk4((y) => circuitRates(mode, y, { beta, n }), x, dt)
    times.push(t)
    values.push(x[0])
  }
  return { x, times, values }
}

describe('gene circuits', () => {
  it('simple regulation reaches half its steady state at ln 2 lifetimes', () => {
    const run = integrate('simple', [0], 5, 2, 10)
    expect(run.x[0]).toBeCloseTo(5, 3)
    expect(halfTime(run.times, run.values)).toBeCloseTo(Math.LN2, 2)
  })
  it('negative autoregulation responds faster than simple regulation to the same steady state', () => {
    const negative = integrate('negative', [0], 20, 2, 20)
    const final = negative.x[0]
    const simple = integrate('simple', [0], final, 2, 20)
    expect(halfTime(negative.times, negative.values)).toBeLessThan(halfTime(simple.times, simple.values) * 0.6)
  })
  it('the toggle switch remembers which side started higher', () => {
    expect(integrate('toggle', [3, 0.1], 4, 2, 40).x[0]).toBeGreaterThan(3)
    expect(integrate('toggle', [0.1, 3], 4, 2, 40).x[0]).toBeLessThan(0.5)
  })
  it('the repressilator keeps oscillating with strong, steep repression', () => {
    const run = integrate('repressilator', [1, 1.5, 2], 10, 3, 80, 0.02)
    const tail = run.values.slice(-1500)
    expect(Math.max(...tail) - Math.min(...tail)).toBeGreaterThan(3)
  })
})

describe('Hodgkin–Huxley', () => {
  it('rests near −65 mV', () => {
    let s = hhRest()
    for (let i = 0; i < 100; i++) s = hhStep(s, 0, 1)
    expect(s.v).toBeGreaterThan(-67)
    expect(s.v).toBeLessThan(-63)
  })
  it('fires a spike above 0 mV for a strong brief pulse and not for a weak one', () => {
    const peak = (amplitude: number) => {
      let s = hhRest()
      let max = -100
      for (let t = 0; t < 20; t += 0.05) {
        s = hhStep(s, t < 1 ? amplitude : 0, 0.05)
        max = Math.max(max, s.v)
      }
      return max
    }
    expect(peak(20)).toBeGreaterThan(20)
    expect(peak(2)).toBeLessThan(-55)
  })
})

describe('diffraction', () => {
  it('J1 matches known values', () => {
    expect(besselJ1(1)).toBeCloseTo(0.44005, 4)
    expect(besselJ1(3.8317)).toBeCloseTo(0, 3)
    expect(besselJ1(10)).toBeCloseTo(0.043473, 4)
  })
  it('the first dark ring of the Airy pattern sits at the Rayleigh distance', () => {
    const lambda = 500
    const na = 1.4
    expect(airy(0, lambda, na)).toBe(1)
    expect(airy(rayleigh(lambda, na), lambda, na)).toBeLessThan(1e-4)
    expect(rayleigh(500, 1.4)).toBeCloseTo(217.9, 1)
  })
})
