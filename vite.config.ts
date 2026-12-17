import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Same /api proxy contract as the live landing app, so wiring to the backend later is a no-op.
export default defineConfig({
  plugins: [react()],
  // The 3D hero is lazy-imported, so three.js already ships as its own chunk.
  build: { chunkSizeWarningLimit: 1000 },
  server: {
    proxy: {
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
      '/uploads': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
})
