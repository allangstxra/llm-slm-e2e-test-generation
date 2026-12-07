/// <reference types="cypress" />

describe('HU3 - Login com usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve exibir mensagem de erro ao realizar login com usuário inválido e senha válida', () => {
    const usernameInvalido = 'usuario_invalido';
    const senhaValida = 'secret_sauce';

    cy.get('[data-test="username"]').type(usernameInvalido);
    cy.get('[data-test="password"]').type(senhaValida);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('Não deve realizar login com sucesso', () => {
    const usernameInvalido = 'usuario_invalido';
    const senhaValida = 'secret_sauce';

    cy.get('[data-test="username"]').type(usernameInvalido);
    cy.get('[data-test="password"]').type(senhaValida);
    cy.get('[data-test="login-button"]').click();

    cy.url().should('not.contain', '/inventory.html');
  });
});