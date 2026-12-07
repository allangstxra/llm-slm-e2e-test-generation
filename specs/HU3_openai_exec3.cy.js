describe('HU3 - Mensagem de erro ao tentar login com usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/'); // atualize a URL se necessário
  });

  it('Deve exibir mensagem de erro ao tentar login com usuário inválido', () => {
    // Preenche o campo de usuário com um usuário inválido
    cy.get('#user-name').type('usuario_invalido');
    // Preenche o campo de senha com uma senha válida (exemplo: 'secret_sauce')
    cy.get('[data-test="password"]').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Verifica que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Garante que não foi feito login (a URL não deve conter '/inventory' ou está ainda na tela de login)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});