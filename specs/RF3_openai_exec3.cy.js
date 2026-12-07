// cypress/e2e/login/invalid_username.spec.js

describe('RF3: Não permitir login com usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/'); // Altere a URL se necessário
  });

  it('Não deve permitir login com usuário inválido e senha válida, exibindo mensagem de erro apropriada', () => {
    // Preencher usuário inválido
    cy.get('#user-name').type('usuario_invalido');

    // Preencher senha válida (por exemplo, a senha padrão conhecida da aplicação)
    cy.get('#password').type('secret_sauce');

    // Clicar no botão de login
    cy.get('#login-button').click();

    // Validar que a mensagem de erro correta está visível
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service');

    // Validar que a URL continua na tela de login (não redirecionou)
    cy.url().should('include', '/');

    // Opcional: garantir que o campo de usuário ainda está visível
    cy.get('#user-name').should('be.visible');
  });
});