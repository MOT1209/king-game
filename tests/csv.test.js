import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toCsv } from '../src/pages/admin/csv.js'

test('csv quotes commas/quotes and neutralizes formulas', () => {
  const out = toCsv(['a', 'b'], [['x,y', 'say "hi"'], ['=SUM(A1)', 'عربي']])
  assert.equal(out, 'a,b\r\n"x,y","say ""hi"""\r\n\'=SUM(A1),عربي')
})
