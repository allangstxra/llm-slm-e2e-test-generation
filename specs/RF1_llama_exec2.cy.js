// cypress/integration/login.spec.js

describe('Login', () => {
  beforeEach(() => {
    // Visita a página de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve realizar login com sucesso e direcionar para a tela "Products"', () => {
    // Obtém as credenciais válidas de usuário
    const username = 'standard_user';
    const password = 'secret_sauce';

    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida se a URL após o login é a esperada para a tela "Products"
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // Valida se um elemento característico da tela "Products" está visível
    cy.get('.title').should('contain', 'Products');
  });

  it('Deve exibir mensagem de erro ao informar credenciais incorretas', () => {
    // Obtém as credenciais inválidas de usuário
    const username = 'usuario_invalido';
    const password = 'senha_invalida';

    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida se a mensagem de erro é exibida
    cy.get('[data-test="error"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});