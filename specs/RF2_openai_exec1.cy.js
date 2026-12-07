describe('RF2 - Login com senha inválida não deve ser permitido', () => {
  it('Não deve permitir login com senha inválida e deve exibir mensagem de erro apropriada', () => {
    cy.visit('https://www.saucedemo.com/');

    // Preenche o campo de usuário válido
    cy.get('#user-name').type('standard_user'); // Substitua por um usuário válido, se necessário

    // Preenche o campo de senha inválida
    cy.get('[data-test="password"]').type('senha_incorreta');

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click();

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Valida que não houve redirecionamento para a tela de produtos
    cy.url().should('eq', 'https://www.saucedemo.com/');
  });
});