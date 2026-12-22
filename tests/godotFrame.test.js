import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { godotStatus } from '../src/lib/godotFrame.js'

const el = (o = {}) => ({ style: {}, getAttribute: (k) => o[k] ?? null, ...o })
const doc = (els, readyState = 'complete') => ({ readyState, getElementById: (id) => els[id] || null })

test('an empty or unfinished page is still loading, not ready', () => {
  assert.equal(godotStatus(null).state, 'loading')
  assert.equal(godotStatus(doc({})).state, 'loading')
  assert.equal(godotStatus(doc({ canvas: el() }, 'loading')).state, 'loading')
})

test('progress, failure and ready follow the Godot page', () => {
  const canvas = el()
  const status = el()
  assert.deepEqual(godotStatus(doc({ canvas, status, 'status-progress': el({ value: '30', max: '120' }) })), { state: 'loading', percent: 25 })
  assert.equal(godotStatus(doc({ canvas, status, 'status-notice': el({ style: { display: 'block' } }) })).state, 'failed')
  assert.equal(godotStatus(doc({ canvas })).state, 'ready')
})

test('the hotel export still has the elements this relies on', () => {
  const html = fs.readFileSync('public/games/hotel/index.html', 'utf8')
  for (const id of ['canvas', 'status', 'status-progress', 'status-notice']) assert.match(html, new RegExp(`id="${id}"`))
  assert.match(html, /statusOverlay\.remove\(\)/)
})
