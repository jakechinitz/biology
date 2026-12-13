import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { topics } from './registry'
import { CheckDiagram } from './ui/CheckDiagram'

test('reading checks have a question, a separate explanation and a usable figure when supplied', () => {
  for (const topic of topics) {
    const checks = topic.body.filter(block => block.kind === 'check')
    if (topic.level >= 5 && topic.level <= 9) expect(checks.length, topic.id).toBeGreaterThan(0)
    for (const check of checks) {
      expect(check.prompt.trim(), topic.id).toContain('?')
      expect(check.explanation.trim(), topic.id).not.toBe('')
      expect(check.explanation, topic.id).not.toBe(check.prompt)
      if (!check.figure) continue
      const html = renderToStaticMarkup(createElement(CheckDiagram, { figure: check.figure }))
      expect(html, topic.id).toContain('<svg')
      expect(html, topic.id).toContain('<figcaption>')
      expect(html, topic.id).not.toMatch(/NaN|undefined|Infinity/)
    }
  }
})
