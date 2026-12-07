describe('Login', () => {
  it('should log in with valid credentials', () => {
    cy.visit('/'); // Navigate to the application URL

    // Fill out the username field
    cy.get('#user-name').type('standard_user');

    // Fill out the password field
    cy.get('#password').type('secret_sauce');

    // Click the login button
    cy.get('#login-button').click();

    // Check if the user is redirected to the Products page
    cy.url().should('include', '/inventory.html');
  });
});
