describe('RF3 - Login com usuário inválido e senha válida', () => {
  beforeEach(() => {
    // Acessa a tela de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve permitir login com usuário inválido e senha válida', () => {
    // Preenche usuário inválido
    cy.get('#user-name').type('usuario_invalido');
    // Preenche senha válida (exemplo: 'secret_sauce')
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que permanece na tela de login (URL não muda)
    cy.url().should('include', '/');

    // Valida mensagem de erro correta
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});