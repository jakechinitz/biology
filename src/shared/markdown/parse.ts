/**
 * A small markdown parser for lesson text: paragraphs, headings, bullet and numbered
 * lists, pipe tables, display math ($$…$$), and inline bold, italic, code, links and $math$.
 * Deliberately small: lessons are written by us, so it only needs what CONTENT.md allows.
 */

export type Inline =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; children: Inline[] }
  | { kind: 'italic'; children: Inline[] }
  | { kind: 'code'; text: string }
  | { kind: 'math'; tex: string; display?: boolean }
  | { kind: 'link'; href: string; children: Inline[] }

export type BlockNode =
  | { kind: 'paragraph'; children: Inline[] }
  | { kind: 'heading'; level: number; children: Inline[] }
  | { kind: 'list'; ordered: boolean; items: Inline[][] }
  | { kind: 'table'; header: Inline[][]; rows: Inline[][][] }
  | { kind: 'math'; tex: string }

export function parseMarkdown(source: string): BlockNode[] {
  const lines = dedent(source).split('\n')
  const blocks: BlockNode[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()
    if (trimmed === '') {
      i++
      continue
    }
    if (trimmed.startsWith('$$')) {
      // Display math: may sit on one line ($$x$$) or span several.
      const rest = trimmed.slice(2)
      const closeSameLine = rest.indexOf('$$')
      if (closeSameLine >= 0) {
        blocks.push({ kind: 'math', tex: rest.slice(0, closeSameLine).trim() })
        const after = rest.slice(closeSameLine + 2).trim()
        if (after) blocks.push({ kind: 'paragraph', children: parseInline(after) })
        i++
        continue
      }
      const tex: string[] = [rest]
      i++
      while (i < lines.length && !lines[i].includes('$$')) tex.push(lines[i++])
      if (i < lines.length) tex.push(lines[i++].split('$$')[0])
      blocks.push({ kind: 'math', tex: tex.join('\n').trim() })
      continue
    }
    const heading = trimmed.match(/^(#{1,4})\s+(.*)$/)
    if (heading) {
      blocks.push({ kind: 'heading', level: heading[1].length, children: parseInline(heading[2]) })
      i++
      continue
    }
    if (trimmed.startsWith('|')) {
      const tableLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith('|')) tableLines.push(lines[i++].trim())
      blocks.push(parseTable(tableLines))
      continue
    }
    const listMarker = /^(?:[-*]|\d+[.)])\s+/
    if (listMarker.test(trimmed)) {
      const ordered = /^\d/.test(trimmed)
      const items: string[] = []
      while (i < lines.length) {
        const current = lines[i]
        const currentTrimmed = current.trim()
        if (listMarker.test(currentTrimmed) && /^\s{0,1}\S/.test(current)) {
          items.push(currentTrimmed.replace(listMarker, ''))
        } else if (currentTrimmed !== '' && /^\s+/.test(current) && items.length > 0) {
          items[items.length - 1] += ' ' + currentTrimmed // continuation of the item above
        } else break
        i++
      }
      blocks.push({ kind: 'list', ordered, items: items.map(parseInline) })
      continue
    }
    const paragraph: string[] = []
    while (i < lines.length) {
      const current = lines[i].trim()
      if (current === '' || current.startsWith('$$') || current.startsWith('|') || /^#{1,4}\s/.test(current)) break
      if (listMarker.test(current) && paragraph.length > 0) break
      paragraph.push(current)
      i++
    }
    blocks.push({ kind: 'paragraph', children: parseInline(paragraph.join(' ')) })
  }
  return blocks
}

function parseTable(lines: string[]): BlockNode {
  const cells = (line: string) =>
    line
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map((cell) => cell.trim())
  const isDivider = (line: string) => /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(line)
  const [headerLine, ...rest] = lines
  const rows = rest.filter((line) => !isDivider(line))
  return {
    kind: 'table',
    header: cells(headerLine).map(parseInline),
    rows: rows.map((line) => cells(line).map(parseInline)),
  }
}

/** Parses inline markup. Math is taken first so that `*` and `_` inside formulas are left alone. */
export function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let buffer = ''
  const flush = () => {
    if (buffer) out.push({ kind: 'text', text: buffer })
    buffer = ''
  }
  let i = 0
  while (i < text.length) {
    const rest = text.slice(i)
    if (rest[0] === '\\' && rest[1] === '$') {
      buffer += '$'
      i += 2
      continue
    }
    if (rest.startsWith('$$')) {
      // Display math inside a list item or paragraph line: rendered as its own centred line.
      const end = text.indexOf('$$', i + 2)
      if (end > i + 2) {
        flush()
        out.push({ kind: 'math', tex: text.slice(i + 2, end).trim(), display: true })
        i = end + 2
        continue
      }
    }
    if (rest[0] === '$') {
      const end = findClosing(text, i + 1, '$')
      if (end > i + 1) {
        flush()
        out.push({ kind: 'math', tex: text.slice(i + 1, end) })
        i = end + 1
        continue
      }
    }
    if (rest[0] === '`') {
      const end = text.indexOf('`', i + 1)
      if (end > i) {
        flush()
        out.push({ kind: 'code', text: text.slice(i + 1, end) })
        i = end + 1
        continue
      }
    }
    if (rest.startsWith('**')) {
      const end = text.indexOf('**', i + 2)
      if (end > i + 2) {
        flush()
        out.push({ kind: 'bold', children: parseInline(text.slice(i + 2, end)) })
        i = end + 2
        continue
      }
    }
    if (rest[0] === '*' && rest[1] !== ' ') {
      const end = text.indexOf('*', i + 1)
      if (end > i + 1 && text[end - 1] !== ' ') {
        flush()
        out.push({ kind: 'italic', children: parseInline(text.slice(i + 1, end)) })
        i = end + 1
        continue
      }
    }
    if (rest[0] === '[') {
      const link = rest.match(/^\[([^\]]+)\]\(([^)\s]+)\)/)
      if (link) {
        flush()
        out.push({ kind: 'link', href: link[2], children: parseInline(link[1]) })
        i += link[0].length
        continue
      }
    }
    buffer += rest[0]
    i++
  }
  flush()
  return out
}

/** Finds the closing delimiter, skipping escaped ones. Returns -1 when there is none. */
function findClosing(text: string, from: number, delimiter: string): number {
  for (let i = from; i < text.length; i++) {
    if (text[i] === '\\') {
      i++
      continue
    }
    if (text[i] === delimiter) return i
  }
  return -1
}

/** Removes the indentation common to every non-blank line except the first. */
function dedent(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n')
  const indents = lines
    .slice(1)
    .filter((line) => line.trim() !== '')
    .map((line) => line.match(/^\s*/)![0].length)
  const common = indents.length ? Math.min(...indents) : 0
  return [lines[0], ...lines.slice(1).map((line) => line.slice(common))].join('\n')
}
