describe('Login', () => {
  it('should display the correct error message when username and password are invalid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_username');
    cy.get('#password').type('wrong_password');
    cy.get('.error-message-container').should('contain.text', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display the correct error message when username is invalid and password is valid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('invalid_username');
    cy.get('#password').type('valid_password');
    cy.get('.error-message-container').should('contain.text', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display the correct error message when username is valid and password is invalid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('valid_username');
    cy.get('#password').type('invalid_password');
    cy.get('.error-message-container').should('contain.text', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display the correct error message when username is valid and password is invalid', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('valid_username');
    cy.get('#password').type('valid_password');
    cy.get('.error-message-container').should('contain.text', 'Epic sadface: Username and password do not match any user in this service');
  });
});
