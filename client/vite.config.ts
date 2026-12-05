import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const { PORT = '3000' } = process.env

export default defineConfig({
  plugins: [react()],
  server: {
    // Send API calls from the React dev server (5173) to the Express server (3000)
    proxy: {
      '/api': { target: `http://localhost:${PORT}`, changeOrigin: true },
      '/auth': { target: `http://localhost:${PORT}`, changeOrigin: true },
    },
  },
})
