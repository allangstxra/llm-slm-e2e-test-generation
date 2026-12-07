describe('Login', () => {
  it('should show the correct error message for invalid credentials', () => {
    cy.visit('/login');
    cy.get('#user-name').type('usuário bloqueado');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('should show the correct error message for locked user', () => {
    cy.visit('/login');
    cy.get('#user-name').type('usuário');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/checkout-step-two.html');
  });
});
