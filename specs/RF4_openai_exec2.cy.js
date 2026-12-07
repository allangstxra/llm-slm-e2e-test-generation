// cypress/e2e/login/blocked_user.spec.js

describe('RF4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve permitir login com usuário bloqueado e deve exibir mensagem de erro específica (CA4)', () => {
    // Preenche o campo de usuário com um usuário bloqueado
    cy.get('#user-name').type('locked_out_user');
    // Preenche o campo de senha com uma senha válida
    cy.get('[data-test="password"]').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a URL não mudou para a tela de produtos
    cy.url().should('eq', 'https://www.saucedemo.com/');

    // Valida a mensagem de erro específica para usuário bloqueado
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out.');
  });
});