/// <reference types="cypress" />

describe('HU4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA4 - Exibir mensagem de erro para usuário bloqueado', () => {
    const username = 'locked_out_user';
    const password = 'secret_sauce';

    cy.get('#user-name').type(username);
    cy.get('#password').type(password);
    cy.get('#login-button').click();

    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });
});