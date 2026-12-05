import { defineConfig } from 'cypress'

// End-to-end test settings.
// Local:  npm run cy:open   or   npm run cy:run   (needs "npm run dev" running)
// Live:   npm run cy:live   (tests the Render site)
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    viewportWidth: 1366,
    viewportHeight: 800,
    defaultCommandTimeout: 15000,
    video: true,
    videoCompression: true,
    screenshotOnRunFailure: true,
  },
})
