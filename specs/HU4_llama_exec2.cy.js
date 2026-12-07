/// <reference types="cypress" />

describe('HU4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    // Visita a página de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('CA4 - Tentativa de login com usuário bloqueado', () => {
    // Dados de teste
    const username = 'locked_out_user';
    const password = 'secret_sauce';

    // Preenche o campo de usuário
    cy.get('[data-test="username"]').type(username);

    // Preenche o campo de senha
    cy.get('[data-test="password"]').type(password);

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Verifica se a mensagem de erro é exibida
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');

    // Verifica se o login não foi bem-sucedido, validando a URL
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});