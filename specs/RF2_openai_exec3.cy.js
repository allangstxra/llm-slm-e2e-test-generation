describe('RF2: Login com senha inválida não deve ser permitido', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Não permite login com senha inválida e exibe mensagem de erro apropriada', () => {
    // Preenche campo de usuário com nome válido
    cy.get('#user-name').type('standard_user');

    // Preenche campo de senha com valor inválido
    cy.get('#password').type('senha_incorreta');

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida que a URL não mudou para tela Products
    cy.url().should('not.include', '/inventory.html');

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');
  });
});