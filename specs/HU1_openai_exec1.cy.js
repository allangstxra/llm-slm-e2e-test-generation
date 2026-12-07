// cypress/e2e/login.spec.js

describe('HU1 - Login de usuário cadastrado', () => {
  it('Deve realizar login com sucesso e direcionar para a tela Products', () => {
    // Visita a página de login
    cy.visit('https://www.saucedemo.com/');

    // Preenche o campo de usuário
    cy.get('#user-name').type('standard_user');

    // Preenche o campo de senha
    cy.get('#password').type('secret_sauce');

    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida se a URL está correta (tela Products)
    cy.url().should('include', '/inventory.html');

    // Valida se um elemento característico da tela Products está visível, por exemplo, o título da página
    cy.get('.title').should('be.visible').and('contain', 'Products');
  });
});