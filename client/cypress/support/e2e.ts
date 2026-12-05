// Custom commands used by the end-to-end tests

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      signUp(name: string, email: string, password: string): Chainable<void>
      signIn(email: string, password: string): Chainable<void>
      signOut(): Chainable<void>
      buryProject(name: string): Chainable<void>
    }
  }
}

// Signing up also signs the new user in and opens My Projects
Cypress.Commands.add('signUp', (name: string, email: string, password: string) => {
  cy.visit('/signup')
  cy.get('#name').type(name)
  cy.get('#email').type(email)
  cy.get('#password').type(password, { log: false })
  cy.get('#confirm').type(password, { log: false })
  cy.contains('button', 'Create Account').click()
  cy.location('pathname').should('eq', '/my-projects')
  cy.contains(`My Profile (${name})`).should('be.visible')
})

Cypress.Commands.add('signIn', (email: string, password: string) => {
  cy.visit('/signin')
  cy.get('#email').type(email)
  cy.get('#password').type(password, { log: false })
  cy.get('form').contains('button', 'Sign In').click()
  cy.location('pathname').should('eq', '/my-projects')
  cy.contains('button', 'Sign Out').should('be.visible')
})

Cypress.Commands.add('signOut', () => {
  cy.contains('button', 'Sign Out').click()
  cy.location('pathname').should('eq', '/')
  cy.contains('a', 'Sign In').should('be.visible')
})

// Fills in the Bury a Project form and lands on the new project's page
Cypress.Commands.add('buryProject', (name: string) => {
  cy.contains('a', 'Bury a Project').click()
  cy.get('#name').type(name)
  cy.get('#description').type('A test project made by the Cypress end-to-end tests.')
  cy.get('#repoLink').type('https://github.com/test/cypress-project')
  cy.get('#techStack').type('React, Node')
  cy.get('#causeOfDeath').click()
  cy.get('li[role="option"]').contains('Scope creep').click()
  cy.get('#epitaph').type('Tested to death.')
  cy.contains('button', 'Bury it').click()
  cy.location('pathname').should('match', /^\/projects\/[a-f0-9]{24}$/)
  cy.contains('h1', name).should('be.visible')
})

export {}
