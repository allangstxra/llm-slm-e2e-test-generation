/// <reference types="cypress" />

describe('HU1 - Login com sucesso', () => {
  const username = 'standard_user';
  const password = 'secret_sauce';

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Realizar login com sucesso', () => {
    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida se a URL corresponde à tela "Products"
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // Valida se um elemento característico da tela "Products" está visível
    cy.get('.title').should('contain', 'Products');
  });

  afterEach(() => {
    // Após o teste, volta para a home
    cy.get('#back-to-products').should('not.exist'); // O botão back-to-products não existe na página de products
  });
});