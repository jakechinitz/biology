import { describe, expect, it } from 'vitest'
import { parseInline, parseMarkdown } from './parse'

describe('parseInline', () => {
  it('reads math before emphasis so formulas keep their stars', () => {
    expect(parseInline('a $x*y*z$ b')).toEqual([
      { kind: 'text', text: 'a ' },
      { kind: 'math', tex: 'x*y*z' },
      { kind: 'text', text: ' b' },
    ])
  })

  it('reads bold, italic, code and links', () => {
    const nodes = parseInline('**big** *small* `D` [book](https://example.com)')
    expect(nodes.map((n) => n.kind)).toEqual(['bold', 'text', 'italic', 'text', 'code', 'text', 'link'])
  })

  it('leaves a lone asterisk alone', () => {
    expect(parseInline('2 * 3')).toEqual([{ kind: 'text', text: '2 * 3' }])
  })
})

describe('parseMarkdown', () => {
  it('splits paragraphs, display math, lists and tables', () => {
    const blocks = parseMarkdown(`First line
continues here.

$$\\langle x^2 \\rangle = 2Dt$$

- one
  still one
- two

| A | B |
|---|---|
| 1 | 2 |`)
    expect(blocks.map((b) => b.kind)).toEqual(['paragraph', 'math', 'list', 'table'])
    const list = blocks[2] as Extract<(typeof blocks)[number], { kind: 'list' }>
    expect(list.items).toHaveLength(2)
    expect(list.items[0]).toEqual([{ kind: 'text', text: 'one still one' }])
    const table = blocks[3] as Extract<(typeof blocks)[number], { kind: 'table' }>
    expect(table.rows).toHaveLength(1)
  })

  it('handles multi-line display math', () => {
    const blocks = parseMarkdown('$$\na = b\n$$')
    expect(blocks).toEqual([{ kind: 'math', tex: 'a = b' }])
  })

  it('reads $$…$$ inside a line, such as an indented list item, as display math', () => {
    expect(parseInline('so $$t = 1$$ and $x$')).toEqual([
      { kind: 'text', text: 'so ' },
      { kind: 'math', tex: 't = 1', display: true },
      { kind: 'text', text: ' and ' },
      { kind: 'math', tex: 'x' },
    ])
  })
})
