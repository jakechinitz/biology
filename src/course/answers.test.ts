import { describe, expect, it } from 'vitest'
import { fmt, isCloseEnough, parseNumber } from './answers'

describe('parseNumber', () => {
  it.each([
    ['0.025', 0.025],
    ['2.5e-2', 0.025],
    ['2.5E-2', 0.025],
    ['2.5 x 10^-2', 0.025],
    ['2.5×10^-2', 0.025],
    ['2.5*10^(-2)', 0.025],
    ['2.5 × 10⁻²', 0.025],
    ['1,200', 1200],
    ['-70 mV', -70],
    ['−70', -70],
    ['10^6', 1e6],
    ['.5', 0.5],
    ['6.02 x 10^23 molecules', 6.02e23],
  ])('reads %s', (input, expected) => {
    const value = parseNumber(input)!
    expect(Math.abs(value - (expected as number)) / Math.abs(expected as number)).toBeLessThan(1e-12)
  })

  it('rejects text without a number', () => {
    expect(parseNumber('about half')).toBeNull()
    expect(parseNumber('')).toBeNull()
  })
})

describe('isCloseEnough', () => {
  it('uses a 5% relative tolerance by default', () => {
    expect(isCloseEnough({ answer: 100 }, 104)).toBe(true)
    expect(isCloseEnough({ answer: 100 }, 106)).toBe(false)
    expect(isCloseEnough({ answer: -89 }, -92)).toBe(true)
  })
})

describe('fmt', () => {
  it('writes everyday numbers plainly and extremes in scientific notation', () => {
    expect(fmt(4.28)).toBe('4.28')
    expect(fmt(1234.5, 4)).toBe('1,235')
    expect(fmt(6.022e23)).toBe('6.02 \\times 10^{23}')
    expect(fmt(1.6e-19, 2)).toBe('1.6 \\times 10^{-19}')
  })
})
