describe('HU1 - Login de usuário já cadastrado', () => {
  beforeEach(() => {
    // Acessa a tela de login antes de cada teste
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve realizar login com sucesso e direcionar para a tela Products', () => {
    // Preenche o campo de usuário
    cy.get('#user-name').type('standard_user');
    // Preenche o campo de senha
    cy.get('#password').type('secret_sauce');
    // Clica no botão de login
    cy.get('#login-button').click();

    // Valida se a URL contém '/inventory.html', que corresponde à tela Products
    cy.url().should('include', '/inventory.html');

    // Valida se um elemento característico da tela Products está visível
    // Por exemplo, o título da página "Products"
    cy.contains('span.title', 'Products').should('be.visible');
  });
});