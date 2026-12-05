describe('Navigation', () => {
  it('shows the home page with the site name and logo', () => {
    cy.visit('/')
    cy.contains('h1', 'Necromancer').should('be.visible')
    cy.get('img[alt="Team Undefined logo"]').should('be.visible')
    cy.contains('Freshly buried').should('be.visible')
    cy.screenshot('01-home')
  })

  it('opens every public page from the nav bar', () => {
    cy.visit('/')
    cy.get('nav').contains('a', 'Graveyard').click()
    cy.location('pathname').should('eq', '/graveyard')
    cy.contains('h1', 'The Graveyard').should('be.visible')
    cy.get('nav').contains('a', 'Graveyard').should('have.class', 'active')

    cy.contains('a', 'Sign In').click()
    cy.contains('h1', 'Sign In').should('be.visible')

    cy.contains('a', 'Sign Up').click()
    cy.contains('h1', 'Sign Up').should('be.visible')
  })

  it('sends signed-out visitors to Sign In for member pages', () => {
    cy.visit('/bury')
    cy.location('pathname').should('eq', '/signin')
  })

  it('shows a 404 page for an unknown address', () => {
    cy.visit('/this-page-does-not-exist')
    cy.contains('This page is dead').should('be.visible')
  })
})
