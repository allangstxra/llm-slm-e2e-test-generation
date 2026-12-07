// cypress/e2e/login_invalid_user.spec.js

describe('HU3 - Login com usuário inválido', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/'); // Altere se necessário
  });

  it('Deve exibir mensagem de erro ao tentar login com usuário inválido e senha válida', () => {
    // Preenche campo de usuário com valor inválido
    cy.get('#user-name').type('usuario_invalido');

    // Preenche campo de senha com valor válido (exemplo: 'secret_sauce')
    cy.get('[data-test="password"]').type('secret_sauce');

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a URL continua na tela de login (login não realizado)
    cy.url().should('include', '/');

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});