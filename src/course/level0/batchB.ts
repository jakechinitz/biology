import type { Topic } from '../types'
import { atomsBonds } from './atoms-bonds'
import { electrostatics } from './electrostatics'
import { hydrophobic } from './hydrophobic'
import { light } from './light'
import { ph } from './ph'
import { water } from './water'
import { weakBonds } from './weak-bonds'

/** Level 0 topics written in batch B. Order does not matter here: `index.ts` sets course order. */
export const batchB: Topic[] = [atomsBonds, weakBonds, water, hydrophobic, ph, electrostatics, light]
