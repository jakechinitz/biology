import type { NumericProblem } from './types'

const SUPERSCRIPTS: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+',
}

/**
 * Reads a number the way people type it: "0.025", "2.5e-2", "2.5 x 10^-2",
 * "2.5×10⁻²", "1,200", "-70 mV". Anything after the number (a unit) is ignored.
 * Returns null when there is no number to read.
 */
export function parseNumber(input: string): number | null {
  let text = input.trim().replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, (run) => '^' + [...run].map((c) => SUPERSCRIPTS[c]).join(''))
  text = text.replace(/[−–—]/g, '-').replace(/\s+/g, ' ')
  // "2.5 x 10^-2", "2.5×10^-2", "2.5*10^-2", "2.5·10^-2"
  const scientific = text.match(/^([+-]?[\d,]*\.?\d+)\s*[x×*·]\s*10\s*\^\s*\(?([+-]?\d+)\)?/i)
  if (scientific) return withExponent(scientific[1], scientific[2])
  // "10^-3" on its own
  const power = text.match(/^([+-])?10\s*\^\s*\(?([+-]?\d+)\)?/)
  if (power) return (power[1] === '-' ? -1 : 1) * Number(`1e${Number(power[2])}`)
  const plain = text.match(/^[+-]?(?:\d{1,3}(?:,\d{3})+|\d*)(?:\.\d+)?(?:e[+-]?\d+)?/i)
  if (!plain || !/\d/.test(plain[0])) return null
  const value = Number(plain[0].replace(/,/g, ''))
  return Number.isFinite(value) ? value : null
}

function withExponent(mantissa: string, exponent: string): number {
  // Building "6.02e23" and parsing it avoids the rounding error of multiplying by 10 ** 23.
  return Number(`${mantissa.replace(/,/g, '')}e${Number(exponent)}`)
}

/** True when `given` is within the problem's relative tolerance of the answer (default 5%). */
export function isCloseEnough(problem: Pick<NumericProblem, 'answer' | 'tolerance'>, given: number): boolean {
  const tolerance = problem.tolerance ?? 0.05
  if (problem.answer === 0) return Math.abs(given) < 1e-12
  return Math.abs(given - problem.answer) <= tolerance * Math.abs(problem.answer)
}

/**
 * Formats a number for prompts and solutions: plain for everyday magnitudes,
 * scientific notation (as LaTeX) for very large or very small ones.
 */
export function fmt(value: number, figures = 3): string {
  if (value === 0) return '0'
  const abs = Math.abs(value)
  if (abs >= 1e-3 && abs < 1e5) {
    const rounded = Number(value.toPrecision(figures))
    return rounded.toLocaleString('en-US', { maximumFractionDigits: 12 })
  }
  const [mantissa, exponent] = value.toExponential(figures - 1).split('e')
  const cleanMantissa = String(Number(mantissa))
  return `${cleanMantissa} \\times 10^{${Number(exponent)}}`
}

/** `fmt` wrapped as inline math, for use inside markdown: "$3.2 \times 10^{-5}$". */
export function num(value: number, figures = 3): string {
  return `$${fmt(value, figures)}$`
}
