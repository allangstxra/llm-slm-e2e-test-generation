describe('HU4 - Login com usuário bloqueado', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve exibir mensagem de erro ao tentar logar com usuário bloqueado', () => {
    // Preenche o campo de usuário com um usuário bloqueado
    cy.get('#user-name').type('locked_out_user');
    // Preenche o campo de senha com uma senha válida
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida que a mensagem de erro correta está visível
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Sorry, this user has been locked out');

    // Garante que a URL permaneceu na tela de login (não logou)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});