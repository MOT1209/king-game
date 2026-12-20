import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// King Craft builds on its own into public/games/kingcraft/, where the site
// serves it inside an iframe (src/pages/GameMine.jsx). Run: npm run build:kingcraft
const here = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  root: here,
  base: './',
  // The game's CSS is plain; keep the site's Tailwind/PostCSS setup out of it.
  css: { postcss: {} },
  build: {
    outDir: fileURLToPath(new URL('../../public/games/kingcraft', import.meta.url)),
    emptyOutDir: true,
    target: 'es2020',
  },
})
