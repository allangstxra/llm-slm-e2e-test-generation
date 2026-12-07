/// <reference types="cypress" />

describe('Teste de Login - RF2', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('CA2: Não deve permitir login com nome de usuário válido e senha inválida', () => {
    // Informar um nome de usuário válido
    const usernameValido = 'standard_user';
    cy.get('[data-test="username"]').type(usernameValido);

    // Informar uma senha inválida
    const senhaInvalida = 'senha_invalida';
    cy.get('[data-test="password"]').type(senhaInvalida);

    // Clicar no botão de login
    cy.get('[data-test="login-button"]').click();

    // Verificar se a mensagem de erro é exibida
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Verificar se o login não foi bem-sucedido (URL não mudou para a tela de produtos)
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });
});