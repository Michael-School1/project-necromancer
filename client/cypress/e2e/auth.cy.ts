describe('Sign up, sign in and sign out', () => {
  const email = `cypress.${Date.now()}@test.com`
  const password = 'password123'

  it('shows validation messages on an empty Sign Up form', () => {
    cy.visit('/signup')
    cy.contains('button', 'Create Account').click()
    cy.contains('Name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
    cy.contains('Password is required').should('be.visible')
    cy.screenshot('02-signup-validation')
  })

  it('signs up a new user and shows their name in the nav bar', () => {
    cy.signUp('Cypress User', email, password)
    cy.contains('a', 'My Projects').should('be.visible')
    cy.screenshot('03-signed-in-navbar')
    cy.signOut()
  })

  it('signs in again and signs out', () => {
    cy.signIn(email, password)
    cy.contains('My Profile (Cypress User)').should('be.visible')
    cy.signOut()
  })

  it('shows an error for a wrong password', () => {
    cy.visit('/signin')
    cy.get('#email').type(email)
    cy.get('#password').type('wrong-password')
    cy.get('form').contains('button', 'Sign In').click()
    cy.contains('Invalid email or password').should('be.visible')
  })
})
