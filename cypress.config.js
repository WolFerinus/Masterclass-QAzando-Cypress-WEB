const { defineConfig } = require('cypress')

module.exports = defineConfig({
  projectId: "ybm1mh",
  e2e: {
    baseUrl: 'https://automationpratice.com.br',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      return config
    }
  }
})
