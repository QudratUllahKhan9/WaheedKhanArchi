import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The build is a classic script (not a module), so dist/index.html also opens
// with a double click, without any server.
const classicScript = {
  name: 'classic-script',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, '')
  }
}

export default defineConfig({
  plugins: [react(), classicScript],
  base: './',
  build: {
    modulePreload: false,
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? true : undefined),
    rollupOptions: { output: { format: 'iife', inlineDynamicImports: true } }
  },
  server: { port: 5173, host: true }
})
