/// <reference types="cypress" />

describe('RF4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve exibir mensagem de erro ao tentar logar com usuário bloqueado', () => {
    const username = 'locked_out_user';
    const password = 'secret_sauce';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });

  it('Não deve redirecionar para a página de produtos', () => {
    const username = 'locked_out_user';
    const password = 'secret_sauce';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});