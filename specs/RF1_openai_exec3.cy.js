// cypress/e2e/login.spec.js

describe('RF1 - Login com sucesso', () => {
  it('CA1: Deve permitir login com usuário e senha válidos e direcionar para a tela Products', () => {
    // Acessar a página de login
    cy.visit('https://www.saucedemo.com/');

    // Preencher o campo de usuário
    cy.get('#user-name').type('standard_user');

    // Preencher o campo de senha
    cy.get('[data-test="password"]').type('secret_sauce');

    // Clicar no botão de login
    cy.get('#login-button').click();

    // Verificar se a URL contém '/inventory.html', que corresponde à tela Products
    cy.url().should('include', '/inventory.html');

    // Validar se um elemento característico da tela Products está visível (exemplo: título da página)
    cy.get('.title').should('be.visible').and('have.text', 'Products');
  });
});