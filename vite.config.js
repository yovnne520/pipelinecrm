import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const port = Number(process.env.PORT) || 3000

// SPA fallback is handled by Vite dev server and preview by default.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: '0.0.0.0', port, allowedHosts: true },
  preview: { host: '0.0.0.0', port, allowedHosts: true },
})
