import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages serves the site from https://mar1yam.github.io/Christina-s-request/
  base: '/Christina-s-request/',
  plugins: [react(), tailwindcss()],
  build: { target: 'es2020', sourcemap: false },
})
