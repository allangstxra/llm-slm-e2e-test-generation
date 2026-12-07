/// <reference types="cypress" />

describe('RF1: Login bem-sucedido', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA1: Login bem-sucedido e redirecionamento para a tela "Products"', () => {
    const username = 'standard_user';
    const password = 'secret_sauce';

    // Preencher campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preencher campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clicar no botão de login
    cy.get('#login-button').click();

    // Validar redirecionamento para a tela "Products"
    cy.url().should('eq', Cypress.config().baseUrl + 'inventory.html');

    // Validar visibilidade do título da tela "Products"
    cy.get('.title').should('contain', 'Products');
  });
});