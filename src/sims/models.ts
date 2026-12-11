/**
 * Pure models behind the Level 1-7 simulations, kept here so they can be tested without a browser.
 */

/** Fraction of sites bound at ligand concentration c (same units as kd), with Hill coefficient n. */
export function hill(c: number, kd: number, n = 1): number {
  if (c <= 0) return 0
  const x = Math.pow(c / kd, n)
  return x / (1 + x)
}

/** Ratio of concentrations taking occupancy from 10% to 90%: 81^(1/n). */
export function hillSpan(n: number): number {
  return Math.pow(81, 1 / n)
}

export type Inhibition = 'none' | 'competitive' | 'noncompetitive'

/** Michaelis–Menten rate with an optional inhibitor at concentration i (Ki in the same units). */
export function michaelisMenten(s: number, vmax: number, km: number, inhibition: Inhibition = 'none', i = 0, ki = 1): number {
  const factor = 1 + i / ki
  if (inhibition === 'competitive') return (vmax * s) / (km * factor + s)
  if (inhibition === 'noncompetitive') return (vmax / factor) * (s / (km + s))
  return (vmax * s) / (km + s)
}

// ---------------------------------------------------------------------------------------------------------------
// Gene circuits. Time in units of the protein's lifetime 1/α (α = 1), concentrations in units of the repression
// threshold K, so every curve is directly comparable.

export type CircuitMode = 'simple' | 'negative' | 'toggle' | 'repressilator'

export interface CircuitState {
  x: number[]
  t: number
}

/** Production rate β, Hill coefficient n, all with α = 1 and K = 1. */
export interface CircuitParams {
  beta: number
  n: number
}

/** Right-hand side of each circuit's equations. */
export function circuitRates(mode: CircuitMode, x: number[], p: CircuitParams): number[] {
  const repress = (r: number) => 1 / (1 + Math.pow(Math.max(r, 0), p.n))
  switch (mode) {
    case 'simple':
      return [p.beta - x[0]]
    case 'negative':
      return [p.beta * repress(x[0]) - x[0]]
    case 'toggle':
      return [p.beta * repress(x[1]) - x[0], p.beta * repress(x[0]) - x[1]]
    case 'repressilator':
      return [p.beta * repress(x[2]) - x[0], p.beta * repress(x[0]) - x[1], p.beta * repress(x[1]) - x[2]]
  }
}

/** One fourth-order Runge–Kutta step. */
export function rk4(rates: (x: number[]) => number[], x: number[], dt: number): number[] {
  const add = (a: number[], b: number[], s: number) => a.map((v, i) => v + b[i] * s)
  const k1 = rates(x)
  const k2 = rates(add(x, k1, dt / 2))
  const k3 = rates(add(x, k2, dt / 2))
  const k4 = rates(add(x, k3, dt))
  return x.map((v, i) => v + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]))
}

/** Time for a trajectory to first reach half of its final value (linear interpolation between samples). */
export function halfTime(times: number[], values: number[]): number {
  const final = values[values.length - 1]
  const start = values[0]
  const half = start + (final - start) / 2
  for (let i = 1; i < values.length; i++) {
    if ((values[i - 1] - half) * (values[i] - half) <= 0 && values[i] !== values[i - 1]) {
      return times[i - 1] + ((half - values[i - 1]) / (values[i] - values[i - 1])) * (times[i] - times[i - 1])
    }
  }
  return NaN
}

// ---------------------------------------------------------------------------------------------------------------
// Hodgkin–Huxley squid axon (1952), modern sign convention: V in mV relative to outside, resting near −65 mV.
// Units: µF/cm², mS/cm², mV, ms, µA/cm². Rate functions from the standard shifted form (rest at −65 mV).

export const HH = { C: 1, gNa: 120, gK: 36, gL: 0.3, ENa: 50, EK: -77, EL: -54.387 }

const safe = (x: number, f: (x: number) => number, limit: number) => (Math.abs(x) < 1e-7 ? limit : f(x))
export const hhRates = {
  am: (v: number) => safe(v + 40, (u) => (0.1 * u) / (1 - Math.exp(-u / 10)), 1),
  bm: (v: number) => 4 * Math.exp(-(v + 65) / 18),
  ah: (v: number) => 0.07 * Math.exp(-(v + 65) / 20),
  bh: (v: number) => 1 / (1 + Math.exp(-(v + 35) / 10)),
  an: (v: number) => safe(v + 55, (u) => (0.01 * u) / (1 - Math.exp(-u / 10)), 0.1),
  bn: (v: number) => 0.125 * Math.exp(-(v + 65) / 80),
}

export interface HHState {
  v: number
  m: number
  h: number
  n: number
}

export function hhRest(v = -65): HHState {
  const r = hhRates
  return { v, m: r.am(v) / (r.am(v) + r.bm(v)), h: r.ah(v) / (r.ah(v) + r.bh(v)), n: r.an(v) / (r.an(v) + r.bn(v)) }
}

/** Advance the model by dt ms with injected current `current` (µA/cm²), using small Euler substeps. */
export function hhStep(s: HHState, current: number, dt: number): HHState {
  const steps = Math.max(1, Math.ceil(dt / 0.01))
  const h = dt / steps
  let { v, m, h: hh, n } = s
  const r = hhRates
  for (let i = 0; i < steps; i++) {
    const iNa = HH.gNa * m ** 3 * hh * (v - HH.ENa)
    const iK = HH.gK * n ** 4 * (v - HH.EK)
    const iL = HH.gL * (v - HH.EL)
    const dv = (current - iNa - iK - iL) / HH.C
    const dm = r.am(v) * (1 - m) - r.bm(v) * m
    const dh = r.ah(v) * (1 - hh) - r.bh(v) * hh
    const dn = r.an(v) * (1 - n) - r.bn(v) * n
    v += h * dv
    m += h * dm
    hh += h * dh
    n += h * dn
  }
  return { v, m, h: hh, n }
}

// ---------------------------------------------------------------------------------------------------------------
// Diffraction: the Airy pattern of a point source imaged through a circular aperture.

/** Bessel function J1 (polynomial approximations from Abramowitz & Stegun 9.4.4 and 9.4.6). */
export function besselJ1(x: number): number {
  const ax = Math.abs(x)
  if (ax < 8) {
    const y = x * x
    const p = x * (72362614232 + y * (-7895059235 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 + y * -30.16036606)))))
    const q = 144725228442 + y * (2300535178 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))))
    return p / q
  }
  const z = 8 / ax
  const y = z * z
  const xx = ax - 2.356194491
  const p = 1 + y * (0.00183105 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * -0.240337019e-6)))
  const q = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)))
  const ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * p - z * Math.sin(xx) * q)
  return x < 0 ? -ans : ans
}

/** Airy intensity at distance r (nm) from the centre, for wavelength λ (nm) and numerical aperture na. */
export function airy(r: number, lambda: number, na: number): number {
  const x = (2 * Math.PI * na * r) / lambda
  if (Math.abs(x) < 1e-6) return 1
  const a = (2 * besselJ1(x)) / x
  return a * a
}

/** Rayleigh resolution 0.61 λ / NA, in the units of λ. */
export function rayleigh(lambda: number, na: number): number {
  return (0.61 * lambda) / na
}
