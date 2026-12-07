describe('HU2 - Mensagem de erro ao login com senha inválida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve exibir mensagem de erro ao tentar logar com usuário válido e senha inválida', () => {
    // Preenche o campo de usuário com usuário válido
    cy.get('#user-name').type('standard_user');

    // Preenche o campo de senha com senha inválida
    cy.get('#password').type('senha_incorreta');

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Garante que continuamos na tela de login (URL não mudou para /inventory.html)
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});