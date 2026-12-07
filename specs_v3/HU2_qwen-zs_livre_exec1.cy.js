describe('Login', () => {
  it('should display an error message when the username is invalid and the password is correct', async () => {
    cy.visit('/'); // Navigate to the application URL

    await cy.get('#user-name').type('standard_user'); // Type standard_user into the username field
    await cy.get('#password').type('wrong_password'); // Type wrong_password into the password field
    await cy.get('#login-button').click(); // Click on the login button

    const errorMessage = await cy.get('.error-message-container').text(); // Get the error message text
    expect(errorMessage).to.include('Epic sadface: Username and password do not match any user in this service'); // Check if the error message contains the expected message
  });
});
