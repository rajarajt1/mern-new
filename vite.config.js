import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' so the production build runs from any static host or subpath
// (GitHub Pages, Netlify, or opening dist/ behind a path prefix).
export default defineConfig({
  base: './',
  plugins: [react()],
})
