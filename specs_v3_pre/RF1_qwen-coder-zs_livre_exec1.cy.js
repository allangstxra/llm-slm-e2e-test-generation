describe('Login', () => {
  it('should display the correct username field and password field', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('usuário');
    cy.get('#password').type('secret_sauce');
    cy.get('.error-message-container').should('not.exist');
  });

  it('should display the correct login button', () => {
    cy.visit('https://www.saucedemo.com');
    cy.get('#login-button').click();
    cy.url().should('include', '/products.html');
  });
});
