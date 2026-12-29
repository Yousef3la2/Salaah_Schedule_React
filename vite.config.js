import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: './', // the site is served from a subfolder on GitHub Pages
  plugins: [react()],
})
