describe('RF3: Não permitir login com usuário inválido e senha válida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve efetuar login e deve exibir mensagem de erro para usuário inválido', () => {
    // Preenche o campo de usuário (inválido)
    cy.get('#user-name').type('usuario_invalido');

    // Preenche o campo de senha (válida)
    cy.get('#password').type('secret_sauce');

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a URL não mudou para a tela de produtos (login não efetuado)
    cy.url().should('eq', 'https://www.saucedemo.com/');

    // Valida que a mensagem de erro correta está visível
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('have.text', 'Epic sadface: Username and password do not match any user in this service');
  });
});