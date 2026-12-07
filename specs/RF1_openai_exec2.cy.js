/// <reference types="cypress" />

describe('RF1 - Login com credenciais válidas', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('CA1: Deve efetuar login com sucesso e redirecionar para tela Products', () => {
    // Preenche usuário válido
    cy.get('#user-name').type('standard_user');
    // Preenche senha válida
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida que a URL está correta (tela Products)
    cy.url().should('include', '/inventory.html');

    // Valida que um elemento característico da tela Products está visível (exemplo: título da página)
    cy.contains('.title', 'Products').should('be.visible');
  });
});