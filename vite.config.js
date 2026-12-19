import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'

// King SDK files served as-is: /sdk/king-sdk.js (one-line include for developers)
// and /sdk/example-game.html (a ready game to download). The source of truth is
// src/sdk/, the same file the studio copies into single-file games.
const SDK_FILES = {
  'sdk/king-sdk.js': 'src/sdk/king-sdk.js',
  'sdk/example-game.html': 'src/sdk/example-game.html',
}
function kingSdkFiles() {
  return {
    name: 'king-sdk-files',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = String(req.url || '').split('?')[0].replace(/^\/+/, '')
        const src = SDK_FILES[path]
        if (!src) return next()
        res.setHeader('Content-Type', path.endsWith('.js') ? 'application/javascript; charset=utf-8' : 'text/html; charset=utf-8')
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.end(fs.readFileSync(src))
      })
    },
    generateBundle() {
      for (const [fileName, src] of Object.entries(SDK_FILES)) {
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
