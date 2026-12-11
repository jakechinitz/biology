import type { Topic } from '../types'
import { chargeVoltage } from './charge-voltage'
import { electrochemical } from './electrochemical'
import { fick } from './fick'
import { lowReynolds } from './low-reynolds'
import { membraneCapacitor } from './membrane-capacitor'
import { nernst } from './nernst'
import { randomWalk } from './random-walk'
import { stokesEinstein } from './stokes-einstein'

/** Level 0 topics written in batch C. Order does not matter here: `index.ts` sets course order. */
export const batchC: Topic[] = [
  randomWalk,
  stokesEinstein,
  fick,
  lowReynolds,
  chargeVoltage,
  membraneCapacitor,
  nernst,
  electrochemical,
]
