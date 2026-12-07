describe('Login', () => {
  it('should display the correct error message for a locked user', () => {
    cy.visit('/login');
    cy.get('#user-name').type(locked_user);
    cy.get('#password').type(secret_sauce);
    cy.get('#login-button').click();
    cy.url().should('contain', 'Sorry, this user has been locked out.');
  });

  it('should display the correct error message for a valid password', () => {
    cy.visit('/login');
    cy.get('#user-name').type(locked_user);
    cy.get('#password').type(secret_sauce);
    cy.get('#login-button').click();
    cy.url().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});
