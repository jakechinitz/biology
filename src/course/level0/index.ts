import type { Topic } from '../types'
import { batchA } from './batchA'
import { batchB } from './batchB'
import { batchC } from './batchC'
import { diffusion } from './diffusion'
import { firstLook } from './first-look'

/**
 * Course order for Level 0: when several lessons are unlocked, earlier ones are offered first.
 * Every Level 0 topic id appears here exactly once.
 */
export const LEVEL0_ORDER = [
  'l0-first-look',
  'l0-scales',
  'l0-counting',
  'l0-exponentials',
  'l0-steady-state',
  'l0-energy-scales',
  'l0-thermal-motion',
  'l0-boltzmann',
  'l0-entropy',
  'l0-free-energy',
  'l0-atoms-bonds',
  'l0-weak-bonds',
  'l0-water',
  'l0-hydrophobic',
  'l0-ph',
  'l0-electrostatics',
  'l0-random-walk',
  'l0-diffusion',
  'l0-stokes-einstein',
  'l0-fick',
  'l0-low-reynolds',
  'l0-charge-voltage',
  'l0-membrane-capacitor',
  'l0-nernst',
  'l0-electrochemical',
  'l0-light',
]

const all = [firstLook, diffusion, ...batchA, ...batchB, ...batchC]

export const level0: Topic[] = LEVEL0_ORDER.flatMap((id) => all.filter((topic) => topic.id === id))
