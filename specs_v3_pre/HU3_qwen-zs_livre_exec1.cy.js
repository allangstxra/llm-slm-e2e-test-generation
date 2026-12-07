describe('Login', () => {
  it('should display an error message when the username is invalid and the password is valid', async () => {
    cy.visit('/login');
    await cy.get('#user-name').type('invalid_user'); // Type 'invalid_user' to simulate a user with an invalid username
    await cy.get('#password').type('secret_sauce'); // Type 'secret_sauce' to simulate a password with a valid one
    await cy.get('.error-message-container').should.exist; // Check if the error message is present in the page
  });
});
