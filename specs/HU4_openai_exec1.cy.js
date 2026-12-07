describe('HU4 - Login com usuário bloqueado', () => {
  it('Deve exibir mensagem de erro ao tentar logar com usuário bloqueado', () => {
    // Acessa a tela de login
    cy.visit('https://www.saucedemo.com/');

    // Preenche o campo de usuário bloqueado
    cy.get('#user-name').type('locked_out_user');
    // Preenche o campo de senha (válida)
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro específica é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Sorry, this user has been locked out.');

    // Valida que não houve redirecionamento para a tela de produtos
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});