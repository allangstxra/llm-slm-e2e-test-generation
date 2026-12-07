// cypress/e2e/login/login_success.spec.js

describe('RF1: Login com usuário e senha válidos', () => {
  it('CA1: Deve efetuar login com sucesso e direcionar para a tela Products', () => {
    // Acessar a tela de login
    cy.visit('https://www.saucedemo.com/')

    // Preencher o campo de usuário
    cy.get('#user-name').type('standard_user')

    // Preencher o campo de senha
    cy.get('#password').type('secret_sauce')

    // Clicar no botão de login
    cy.get('#login-button').click()

    // Validar que a URL corresponde à tela "Products"
    cy.url().should('include', '/inventory.html')

    // Validar que um elemento característico da tela "Products" está visível
    cy.get('.title').should('be.visible').and('have.text', 'Products')
  })
})