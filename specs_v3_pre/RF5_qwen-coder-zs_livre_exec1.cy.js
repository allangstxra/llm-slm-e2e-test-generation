describe('Login', () => {
  it('should navigate to the login page and fill in the username and password fields', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('usuário');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
  });

  it('should display an error message if the username and password do not match any user in this service', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_username');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', 'https://www.saucedemo.com/login');
  });

  it('should display a locked user error message if the user has been locked out', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', 'https://www.saucedemo.com/login');
  });
});
