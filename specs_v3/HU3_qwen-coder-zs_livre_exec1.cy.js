describe('Login', () => {
  it('should display an error message for invalid credentials', () => {
    cy.visit('/login');
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display an error message for locked user', () => {
    cy.visit('/login');
    cy.get('#user-name').type('usuario');
    cy.get('#password').type('senha');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });

  it('should display an error message for invalid credentials and lock user', () => {
    cy.visit('/login');
    cy.get('#user-name').type('invalid_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('not.match', '/login');
    cy.get('.error-message-container').text().should('contain', 'Epic sadface: Username and password do not match any user in this service');
    cy.get('.error-message-container').text().should('contain', 'Sorry, this user has been locked out.');
  });
});
