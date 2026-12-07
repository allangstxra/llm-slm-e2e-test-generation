describe('Login', () => {
  it('should display an error message when username and password are incorrect', () => {
    cy.visit('https://www.saucedemo.com');

    // Fill the username field with 'standard_user'
    cy.get('#user-name').type('standard_user');

    // Fill the password field with 'wrong_password'
    cy.get('#password').type('wrong_password');

    // Click the login button
    cy.get('#login-button').click();

    // Check if the error message is displayed
    cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});
