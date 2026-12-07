describe('HU3 - Mensagem de erro para usuário inválido com senha válida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/'); // ajuste a URL se necessário
  });

  it('Deve exibir mensagem de erro ao tentar login com usuário inválido e senha válida', () => {
    // Preenche campo de usuário com um usuário inexistente
    cy.get('#user-name').type('usuario_invalido');
    // Preenche campo de senha com uma senha válida (padrão dos usuários válidos, por exemplo)
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Valida que ainda está na página de login (opcional: checa se campo de usuário está visível)
    cy.url().should('eq', 'https://www.saucedemo.com/');
    cy.get('#user-name').should('be.visible');
  });
});