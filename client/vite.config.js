import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
      host: true,
      proxy: {
        '/files': {
          target: process.env.BACKEND_URL || 'http://localhost:3000',
          changeOrigin: true
        }
      }
  }
})
