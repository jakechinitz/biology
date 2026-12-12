import katex from 'katex'
import 'katex/dist/katex.min.css'
import { Fragment, useMemo, type ReactNode } from 'react'
import { parseMarkdown, type BlockNode, type Inline } from './parse'
import './markdown.css'

/** Renders lesson markdown, with KaTeX for math. `inline` renders a single line without a paragraph wrapper. */
export function Markdown(props: { children: string; inline?: boolean; className?: string }) {
  const blocks = useMemo(() => parseMarkdown(props.children), [props.children])
  if (props.inline && blocks.length === 1 && blocks[0].kind === 'paragraph') {
    return <span className={props.className}>{renderInlines(blocks[0].children)}</span>
  }
  return <div className={['md', props.className].filter(Boolean).join(' ')}>{blocks.map(renderBlock)}</div>
}

function renderBlock(block: BlockNode, key: number): ReactNode {
  switch (block.kind) {
    case 'paragraph':
      return <p key={key}>{renderInlines(block.children)}</p>
    case 'heading': {
      const Tag = (`h${Math.min(6, block.level + 2)}` as unknown) as 'h3'
      return <Tag key={key}>{renderInlines(block.children)}</Tag>
    }
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag key={key}>
          {block.items.map((item, i) => (
            <li key={i}>{renderInlines(item)}</li>
          ))}
        </Tag>
      )
    }
    case 'table':
      return (
        <div key={key} className="md__table">
          <table>
            <thead>
              <tr>
                {block.header.map((cell, i) => (
                  <th key={i}>{renderInlines(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{renderInlines(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'math':
      return <TeX key={key} tex={block.tex} display />
  }
}

function renderInlines(nodes: Inline[]): ReactNode {
  return nodes.map((node, i) => <Fragment key={i}>{renderInline(node)}</Fragment>)
}

function renderInline(node: Inline): ReactNode {
  switch (node.kind) {
    case 'text':
      return node.text
    case 'bold':
      return <strong>{renderInlines(node.children)}</strong>
    case 'italic':
      return <em>{renderInlines(node.children)}</em>
    case 'code':
      return <code>{node.text}</code>
    case 'math':
      return <TeX tex={node.tex} display={node.display} />
    case 'link':
      return (
        <a href={node.href} target="_blank" rel="noreferrer">
          {renderInlines(node.children)}
        </a>
      )
  }
}

function TeX(props: { tex: string; display?: boolean }) {
  const html = useMemo(
    () => katex.renderToString(props.tex, { displayMode: props.display, throwOnError: false, strict: 'ignore' }),
    [props.tex, props.display],
  )
  const Tag = props.display ? 'div' : 'span'
  return <Tag className={props.display ? 'md__display-math' : undefined} dangerouslySetInnerHTML={{ __html: html }} />
}
