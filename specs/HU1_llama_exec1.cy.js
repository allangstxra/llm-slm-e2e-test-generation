// cypress/integration/login.spec.js

describe('HU1: Login com sucesso', () => {
  beforeEach(() => {
    // Visita a página de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve realizar login com sucesso e direcionar para a tela "Products"', () => {
    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type('standard_user');

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type('secret_sauce');

    // Clica no botão de login
    cy.get('#login-button').click();

    // Verifica se a URL corresponde à tela "Products"
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // OU verifica se um elemento característico da tela "Products" está visível
    cy.get('.title').should('contain', 'Products');
  });
});