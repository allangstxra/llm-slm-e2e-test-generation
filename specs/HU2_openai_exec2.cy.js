// cypress/e2e/login_invalid_password.spec.js

describe('HU2 - Login com senha inválida', () => {
  it('Deve exibir mensagem de erro ao informar senha inválida para usuário válido', () => {
    // Acesse a tela de login
    cy.visit('https://www.saucedemo.com/');

    // Insira usuário válido
    cy.get('#user-name').type('standard_user');

    // Insira senha inválida
    cy.get('[data-test="password"]').type('senha_incorreta');

    // Clique no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valide que o login NÃO foi bem-sucedido: permanece na tela de login (campo de usuário ainda presente)
    cy.get('#user-name').should('be.visible');

    // Valide a mensagem de erro
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});