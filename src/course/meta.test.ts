import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { metaFile } from './meta.build'
import { topics } from './registry'

const path = fileURLToPath(new URL('./meta.gen.ts', import.meta.url))

/**
 * `meta.gen.ts` is the course map's metadata with none of the topic content, so the app's first screens and the
 * scheduler can run without downloading every topic. It is generated from the topic files; this test keeps it in
 * step. To regenerate after adding or editing a topic: `npm run gen:meta`.
 */
describe('meta.gen.ts', () => {
  it('matches the topic files', () => {
    const wanted = metaFile(topics)
    if (process.env.GEN_META) {
      writeFileSync(path, wanted)
      return
    }
    const found = readFileSync(path, 'utf8')
    expect(found, 'src/course/meta.gen.ts is out of date: run `npm run gen:meta`').toBe(wanted)
  })
})
