describe('Resurrect, revive and profile', () => {
  const stamp = Date.now()
  const ownerEmail = `bury.${stamp}@test.com`
  const necroEmail = `necro.${stamp}@test.com`
  const password = 'password123'
  const name = `Haunted Project ${stamp}`

  it('lets another user resurrect and revive a project', () => {
    cy.signUp('Grave Digger', ownerEmail, password)
    cy.buryProject(name)
    cy.signOut()

    cy.signUp('Necro Tester', necroEmail, password)
    cy.get('nav').contains('a', 'Graveyard').click()
    cy.get('input[type="text"]').first().type(String(stamp))
    cy.contains(name).click()

    cy.contains('button', 'Pay respects (0)').click()
    cy.contains('button', 'Pay respects (1)').should('be.visible')

    cy.contains('button', 'Resurrect this project').click()
    cy.contains('Being Revived').should('be.visible')

    cy.contains('button', 'Mark as Revived').click()
    cy.get('[role="dialog"] input').type('https://github.com/test/revived')
    cy.get('[role="dialog"]').contains('button', 'Mark Revived').click()
    cy.contains('Revived').should('be.visible')
    cy.contains('https://github.com/test/revived').should('be.visible')
    cy.screenshot('06-project-revived')

    cy.contains('a', 'My Projects').click()
    cy.contains('button', "I'm reviving").click()
    cy.contains(name).should('be.visible')
  })

  it('updates and deletes the user profile', () => {
    cy.signIn(necroEmail, password)
    cy.contains('a', 'My Profile').click()
    cy.get('#name').clear().type('Necro Renamed')
    cy.contains('button', 'Save changes').click()
    cy.contains('Profile updated.').should('be.visible')
    cy.contains('My Profile (Necro Renamed)').should('be.visible')
    cy.screenshot('07-profile-updated')

    cy.contains('button', 'Delete my account').click()
    cy.get('[role="dialog"]').contains('button', 'Delete account').click()
    cy.location('pathname').should('eq', '/')
    cy.contains('a', 'Sign In').should('be.visible')
  })
})
