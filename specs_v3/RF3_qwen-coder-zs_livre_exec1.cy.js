describe('Login', () => {
  it('should display an error message when the username is invalid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display an error message when the password is invalid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('usuario');
    cy.get('#password').type('invalid_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display an error message when the username is invalid and the password is valid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display an error message when the username is invalid and the password is valid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});
