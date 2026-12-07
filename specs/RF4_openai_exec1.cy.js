describe('RF4: Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve permitir login com usuário bloqueado e senha válida', () => {
    // Preenche usuário bloqueado e senha válida
    cy.get('#user-name').type('locked_out_user');
    cy.get('#password').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out');

    // Valida que a URL permanece na tela de login (não houve navegação)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});