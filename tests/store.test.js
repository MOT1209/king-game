import test from 'node:test'
import assert from 'node:assert/strict'

// Runs in its own process (node --test), so the Supabase env stays local to this file.
process.env.SUPABASE_URL = 'https://db.example'
process.env.SUPABASE_SERVICE_ROLE_KEY = 'service'
const { default: data } = await import('../api/app/[id]/data.js')

async function call(body, headers) {
  const res = {
    code: 200, out: undefined,
    setHeader() {}, status(c) { this.code = c; return this },
    json(o) { this.out = o; return this }, end(o) { this.out = o; return this },
  }
  await data({ method: 'POST', body, headers, query: {}, socket: { remoteAddress: '10.9.9.9' } }, res)
  return res
}

test('a failed read never lets a write overwrite the whole collection', async () => {
  const writes = []
  const realFetch = globalThis.fetch
  globalThis.fetch = async (url, opts = {}) => {
    if ((opts.method || 'GET') === 'GET') return new Response('upstream down', { status: 503 })
    writes.push(JSON.parse(opts.body))
    return new Response('', { status: 201 })
  }
  try {
    const res = await call({ action: 'insert', collection: 'saves', data: { level: 2 } }, { 'x-whacka-uid': 'guestCCCCCC' })
    assert.equal(res.code, 500)
    assert.equal(writes.length, 0, 'nothing may be written after a failed read')
  } finally {
    globalThis.fetch = realFetch
  }
})

test('a missing key still reads as empty', async () => {
  const realFetch = globalThis.fetch
  globalThis.fetch = async (url, opts = {}) =>
    (opts.method || 'GET') === 'GET' ? new Response('[]', { status: 200 }) : new Response('', { status: 201 })
  try {
    const res = await call({ action: 'select', collection: 'saves' }, { 'x-whacka-uid': 'guestDDDDDD' })
    assert.equal(res.code, 200)
    assert.deepEqual(res.out, [])
  } finally {
    globalThis.fetch = realFetch
  }
})
