describe('Project CRUD', () => {
  const stamp = Date.now()
  const name = `Cypress Project ${stamp}`

  it('buries, edits and deletes a project', () => {
    cy.signUp('Project Owner', `owner.${stamp}@test.com`, 'password123')

    // Create
    cy.buryProject(name)
    cy.screenshot('04-project-created')

    // Read: it shows in the graveyard and search finds it
    cy.get('nav').contains('a', 'Graveyard').click()
    cy.get('input[type="text"]').first().type(String(stamp))
    cy.contains(name).should('be.visible').click()

    // Update
    cy.contains('a', 'Edit').click()
    cy.get('#name').clear().type(`${name} 2`)
    cy.contains('button', 'Save changes').click()
    cy.contains('h1', `${name} 2`).should('be.visible')
    cy.screenshot('05-project-updated')

    // Delete
    cy.contains('button', 'Delete').click()
    cy.get('[role="dialog"]').contains('button', 'Delete').click()
    cy.location('pathname').should('eq', '/my-projects')
    cy.contains(`${name} 2`).should('not.exist')
  })
})
