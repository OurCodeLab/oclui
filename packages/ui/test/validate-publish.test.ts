import { expect, test } from 'vitest'
import path from 'path'
import { execFileSync } from 'child_process'

test('validate-publish script prints enabled components', () => {
  const cmd = path.resolve(__dirname, '../scripts/validate-publish.cjs')
  const out = execFileSync('node', [cmd], { cwd: path.resolve(__dirname, '..') }).toString()
  expect(out).toContain('Components to publish:')
})
