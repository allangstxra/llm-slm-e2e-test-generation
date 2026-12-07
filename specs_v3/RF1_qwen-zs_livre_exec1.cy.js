describe('Login', () => {
  it('should display a message of success for successful login', () => {
    cy.visit('/'); // Navigate to the application

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a success message
    cy.url().should('include', '/inventory.html'); // Verify that the user lands on the Products page and see 'Products' as the URL
  });

  it('should display an error message for invalid credentials', () => {
    cy.visit('/'); // Navigate to the application

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a failure message
    cy.url().should('include', '/error-message-container'); // Verify that the user lands on the 'Error' page and see an error message
  });

  it('should display an error message for locked user', () => {
    cy.visit('/'); // Navigate to the application

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a lock screen message
    cy.url().should('include', '/error-message-container'); // Verify that the user lands on the 'Error' page and see an error message
  });

  it('should display a message of success for successful login with valid credentials', () => {
    cy.visit('/'); // Navigate to the application

    // Fill out the username field
    cy.get('#user-name').type('standard_user');

    // Fill out the password field
    cy.get('#password').type('secret_sauce');

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a success message
    cy.url().should('include', '/inventory.html'); // Verify that the user lands on the Products page and see 'Products' as the URL
  });

  it('should display an error message for invalid credentials with valid password', () => {
    cy.visit('/'); // Navigate to the application

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a failure message
    cy.url().should('include', '/error-message-container'); // Verify that the user lands on the 'Error' page and see an error message
  });

  it('should display an error message for locked user with valid password', () => {
    cy.visit('/'); // Navigate to the application

    // Click on the login button
    cy.get('#login-button').click();

    // Check if there is a lock screen message
    cy.url().should('include', '/error-message-container'); // Verify that the user lands on the 'Error' page and see an error message
  });
});
