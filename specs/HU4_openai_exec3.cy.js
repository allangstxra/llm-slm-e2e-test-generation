// cypress/e2e/login/blocked_user.spec.js

describe('HU4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('CA4: Deve exibir mensagem de erro ao tentar logar com usuário bloqueado', () => {
    // Preenche o campo de usuário com um usuário bloqueado
    cy.get('#user-name').type('locked_out_user');

    // Preenche o campo de senha com uma senha válida
    cy.get('#password').type('secret_sauce');

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro correta está visível
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');

    // Valida que o login NÃO foi realizado (continua na tela de login)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});