import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import path from 'node:path'

// `npm run build` writes ONE self-contained index.html (JS, CSS and the
// portrait inlined) to the repo root, plus favicon.png from public/.
// That file opens by double-click and is served as-is by GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsInlineLimit: 100_000_000,
  },
})
