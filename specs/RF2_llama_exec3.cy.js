/// <reference types="cypress" />

describe('RF2 - Login com nome de usuário válido e senha inválida', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA2 - Exibir mensagem de erro ao tentar logar com senha inválida', () => {
    const username = 'standard_user';
    const password = 'senha_invalida';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});