import { BOLTZMANN, ELEMENTARY_CHARGE } from '@/course/constants'

/** Pure physics behind the simulations, kept here so it can be tested. */

/** kT/(ze) in millivolts at `celsius`. */
export function thermalVoltage(celsius: number, valence = 1): number {
  return ((BOLTZMANN * (celsius + 273.15)) / (valence * ELEMENTARY_CHARGE)) * 1000
}

/** Nernst potential (inside relative to outside) in mV. `valence` must be non-zero (e.g. +1, −1, +2). */
export function nernst(outside: number, inside: number, valence: number, celsius: number): number {
  if (valence === 0) throw new Error('nernst: valence must be non-zero')
  return thermalVoltage(celsius, valence) * Math.log(outside / inside)
}

export interface IonState {
  inside: number // mM
  outside: number // mM
  permeability: number // relative to K+
}

/**
 * Goldman–Hodgkin–Katz resting potential (inside relative to outside) in mV for K+, Na+ and Cl−.
 * Monovalent ions only (a Ca²⁺ term needs a different form). Chloride is negative, so its inside and outside swap
 * places in the formula.
 */
export function goldman(ions: { K: IonState; Na: IonState; Cl: IonState }, celsius: number): number {
  const top = ions.K.permeability * ions.K.outside + ions.Na.permeability * ions.Na.outside + ions.Cl.permeability * ions.Cl.inside
  const bottom = ions.K.permeability * ions.K.inside + ions.Na.permeability * ions.Na.inside + ions.Cl.permeability * ions.Cl.outside
  return thermalVoltage(celsius) * Math.log(top / bottom)
}

/** Fraction of molecules in the upper of two states separated by `gap` (same units as kT). */
export function upperFraction(gap: number, kT: number): number {
  const weight = Math.exp(-gap / kT)
  return weight / (1 + weight)
}

/** A normally distributed number (mean 0, sd 1), Box–Muller. */
export function gaussian(random: () => number = Math.random): number {
  let u = 0
  while (u === 0) u = random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random())
}
