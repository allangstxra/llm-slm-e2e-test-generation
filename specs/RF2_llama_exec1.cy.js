// cypress/integration/login.spec.js

describe('Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve exibir mensagem de erro ao informar usuário válido e senha inválida', () => {
    const username = 'standard_user';
    const password = 'senha_invalida';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('Não deve permitir login com usuário válido e senha inválida', () => {
    const username = 'standard_user';
    const password = 'senha_invalida';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.url().should('not.contain', '/inventory.html');
  });
});