/// <reference types="cypress" />

describe('HU4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA4 - Exibir mensagem de erro ao realizar login com usuário bloqueado', () => {
    const username = 'locked_out_user';
    const password = 'secret_sauce';

    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password);
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });
});