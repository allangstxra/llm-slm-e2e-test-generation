// cypress/integration/login.spec.js

describe('Login', () => {
  beforeEach(() => {
    // Visita a página de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve realizar login com sucesso e redirecionar para a tela "Products"', () => {
    // Dados de teste
    const username = 'standard_user';
    const password = 'secret_sauce';

    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a URL corresponde à tela "Products"
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // Valida que um elemento característico da tela "Products" está visível
    cy.get('[data-test="title"]').should('contain', 'Products');
  });
});