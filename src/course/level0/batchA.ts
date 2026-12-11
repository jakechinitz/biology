import type { Topic } from '../types'
import { boltzmann } from './boltzmann'
import { counting } from './counting'
import { energyScales } from './energy-scales'
import { entropy } from './entropy'
import { exponentials } from './exponentials'
import { freeEnergy } from './free-energy'
import { scales } from './scales'
import { steadyState } from './steady-state'
import { thermalMotion } from './thermal-motion'

/** Level 0 topics written in batch A. Order does not matter here: `index.ts` sets course order. */
export const batchA: Topic[] = [
  scales,
  counting,
  exponentials,
  steadyState,
  energyScales,
  thermalMotion,
  boltzmann,
  entropy,
  freeEnergy,
]
