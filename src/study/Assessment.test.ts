import { expect, test } from 'vitest'
import { topics } from '@/course/registry'
import { levels } from '@/course/levels'
import { assessmentItems } from './Assessment'

test('each cumulative check samples both skills per level and ends in a case', () => {
  for (const { number } of levels) {
    const items = assessmentItems(topics, number)
    expect(items.length).toBe(2 * number + 3)
    expect(items.filter(q => q.problem.kind === 'numeric')).toHaveLength(number + 1)
    expect(items.at(-1)?.problem.kind).toBe('explain')
    expect(items.at(-1)?.problem.prompt).toContain('fictional')
  }
})
