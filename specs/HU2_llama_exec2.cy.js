/// <reference types="cypress" />

describe('HU2 - Login com usuário válido e senha inválida', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA2 - Exibir mensagem de erro ao realizar login com usuário válido e senha inválida', () => {
    const usuarioValido = 'standard_user';
    const senhaInvalida = 'senha_invalida';

    cy.get('[data-test="username"]').type(usuarioValido);
    cy.get('[data-test="password"]').type(senhaInvalida);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('CA2 - Validar que o login não foi bem-sucedido', () => {
    const usuarioValido = 'standard_user';
    const senhaInvalida = 'senha_invalida';

    cy.get('[data-test="username"]').type(usuarioValido);
    cy.get('[data-test="password"]').type(senhaInvalida);
    cy.get('[data-test="login-button"]').click();

    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });
});