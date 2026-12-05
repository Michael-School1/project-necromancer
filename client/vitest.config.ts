import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Unit test settings (run with: npm test)
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    include: ['tests/**/*.test.{ts,tsx}'],
    css: false,
  },
})
