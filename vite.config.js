import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served from the custom domain root (studiochawla.com), so base is '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: { open: true },
})
