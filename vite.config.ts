import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Build-time environment (Node); declared here so no extra type package is needed.
declare const process: { env: Record<string, string | undefined> }

export default defineConfig({
  // Base path the site is served from. Defaults to the GitHub Pages preview
  // (https://mar1yam.github.io/Christina-s-request/); AWS Amplify builds with BASE_PATH=/ (see amplify.jsonc).
  base: process.env.BASE_PATH || '/Christina-s-request/',
  plugins: [react(), tailwindcss()],
  build: { target: 'es2020', sourcemap: false },
})
