/**
 * A small seeded random number generator, so a problem can be regenerated
 * exactly from its seed (for review, sharing, and tests).
 */
export interface Rng {
  /** Uniform in [0, 1). */
  next(): number
  /** Uniform in [min, max). */
  range(min: number, max: number): number
  /** Integer in [min, max], inclusive. */
  int(min: number, max: number): number
  /** One element of a non-empty list. */
  pick<T>(items: readonly T[]): T
  /** A shuffled copy. */
  shuffle<T>(items: readonly T[]): T[]
  /** A value in [min, max] rounded to `figures` significant figures, so prompts show clean numbers. */
  nice(min: number, max: number, figures?: number): number
}

/** mulberry32: tiny, fast, and good enough for picking problem numbers. */
export function createRng(seed: number): Rng {
  let state = seed >>> 0
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const rng: Rng = {
    next,
    range: (min, max) => min + (max - min) * next(),
    int: (min, max) => Math.floor(min + (max - min + 1) * next()),
    pick: (items) => items[Math.floor(next() * items.length)],
    shuffle(items) {
      const copy = [...items]
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1))
        ;[copy[i], copy[j]] = [copy[j], copy[i]]
      }
      return copy
    },
    nice(min, max, figures = 2) {
      return roundSig(rng.range(min, max), figures)
    },
  }
  return rng
}

export function randomSeed(): number {
  return Math.floor(Math.random() * 2 ** 32)
}

/** Rounds to `figures` significant figures. */
export function roundSig(value: number, figures: number): number {
  if (value === 0 || !Number.isFinite(value)) return value
  const magnitude = Math.floor(Math.log10(Math.abs(value)))
  const factor = 10 ** (figures - 1 - magnitude)
  return Math.round(value * factor) / factor
}
