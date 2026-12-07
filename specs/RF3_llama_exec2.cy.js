/// <reference types="cypress" />

describe('RF3 - Login com nome de usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA3 - Exibir mensagem de erro ao tentar logar com nome de usuário inválido e senha válida', () => {
    const usernameInvalido = 'usuario_invalido';
    const senhaValida = 'secret_sauce';

    cy.get('[data-test="username"]').type(usernameInvalido);
    cy.get('[data-test="password"]').type(senhaValida);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});