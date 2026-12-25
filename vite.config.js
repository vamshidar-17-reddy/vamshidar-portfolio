import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps the built portfolio publishable on any path
// (GitHub Pages subdirectory, Netlify, Vercel, or a custom domain).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: true,
  },
})
