/// <reference types="cypress" />

describe('RF3 - Login com nome de usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('CA3 - Não deve permitir login com sucesso e exibir mensagem de erro', () => {
    const usernameInvalido = 'usuario_invalido';
    const senhaValida = 'secret_sauce';

    cy.get('[data-test="username"]').type(usernameInvalido);
    cy.get('[data-test="password"]').type(senhaValida);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service');

    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});