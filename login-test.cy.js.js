describe('Login test', () => {
  it('successful login to the website', () => {

    // Step 1: Open the login page
    cy.visit('https://example-app.com/login')

    // Step 2: Fill in the login fields
    cy.get('[name="email"]').type('test@example.com')
    cy.get('[name="password"]').type('password123')

    // Step 3: Click the login button
    cy.contains('Login').click()

    // Step 4: Verify that login was successful
    cy.url().should('include', '/dashboard') // check that the URL has changed
  })
})