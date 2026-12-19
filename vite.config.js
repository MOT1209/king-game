import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'

// King SDK files served as-is under /sdk/: the one-line include (king-sdk.js),
// the example game, and the adapters for each engine (/sdk/engines/...). The
// source of truth is src/sdk/, the same file the studio inlines into uploads.
function sdkFiles(dir = 'src/sdk', base = 'sdk') {
  const out = {}
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const src = dir + '/' + entry.name
    const at = base + '/' + entry.name
    if (entry.isDirectory()) Object.assign(out, sdkFiles(src, at))
    else out[at] = src
  }
  return out
}
const TEXT_TYPES = { js: 'application/javascript', html: 'text/html' }
function kingSdkFiles() {
  return {
    name: 'king-sdk-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = String(req.url || '').split('?')[0].replace(/^\/+/, '')
        const src = sdkFiles()[path]
        if (!src) return next()
        const ext = path.split('.').pop()
        res.setHeader('Content-Type', (TEXT_TYPES[ext] || 'text/plain') + '; charset=utf-8')
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.end(fs.readFileSync(src))
      })
    },
    generateBundle() {
      for (const [fileName, src] of Object.entries(sdkFiles())) {
        this.emitFile({ type: 'asset', fileName, source: fs.readFileSync(src, 'utf8') })
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), kingSdkFiles()],
  base: process.env.VITE_BASE || '/',
  build: {
    rollupOptions: {
      output: {
        // Keep the heavy 3D engine and the auth SDK out of the app entry chunk so
        // they cache separately and the first paint loads less.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('/three/')) return 'three'
          if (id.includes('@supabase')) return 'supabase'
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) return 'react'
          return undefined
        },
      },
    },
  },
})
