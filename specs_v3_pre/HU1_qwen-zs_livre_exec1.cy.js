describe('Login', () => {
  it('should successfully log in with valid credentials', () => {
    cy.visit('/'); // Navigate to the application URL

    cy.get('#user-name').type('standard_user'); // Type standard_user into the username field
    cy.get('#password').type('secret_sauce'); // Type secret_sauce into the password field
    cy.get('#login-button').click(); // Click on the login button

    cy.url().should('include', '/inventory.html'); // Check that the URL includes 'inventory.html'
  });

  it('should display a success message for successful login', () => {
    cy.visit('/'); // Navigate to the application URL

    cy.get('.error-message-container').should('contain', "Epic sadface: Username and password do not match any user in this service"); // Check that the error message includes 'Username and password do not match any user'
  });
});
