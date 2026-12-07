describe('RF4 - Não permitir login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve permitir login com usuário bloqueado e senha válida', () => {
    // Preenche o campo de usuário bloqueado
    cy.get('#user-name').type('locked_out_user');
    // Preenche o campo de senha válida
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out');

    // Garante que não foi redirecionado para a tela Products
    cy.url().should('eq', 'https://www.saucedemo.com/');
    // Opcional: valida que o campo de usuário continua visível
    cy.get('#user-name').should('be.visible');
  });
});