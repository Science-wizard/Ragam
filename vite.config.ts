import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // relative base so the production build works from GitHub Pages
  // (main branch / docs) as well as any static sub-path
  base: './',
  // GitHub Pages deploys from main / docs — build straight into docs/
  build: { outDir: 'docs', emptyOutDir: true },
  plugins: [react(), tailwindcss()],
})
