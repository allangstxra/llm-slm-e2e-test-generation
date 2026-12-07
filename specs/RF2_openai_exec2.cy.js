describe('RF2 - Login com senha inválida não deve ser permitido', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não deve permitir login com usuário válido e senha inválida', () => {
    // Preencher campo usuário com valor válido
    cy.get('#user-name').type('standard_user');
    // Preencher campo senha com valor inválido
    cy.get('#password').type('senha_incorreta');
    // Clicar no botão de login
    cy.get('#login-button').click();

    // Validar que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Epic sadface: Username and password do not match any user in this service');

    // Validar que NÃO redirecionou para tela de produtos (login não foi bem-sucedido)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});