// cypress/e2e/login.spec.js

describe('HU1 - Login de usuário já cadastrado', () => {
  it('CA1: Deve permitir login com usuário e senha válidos, direcionando para a tela "Products"', () => {
    // Dados do usuário de teste
    const usuarioValido = 'standard_user'
    const senhaValida = 'secret_sauce'

    // Acessa a página de login
    cy.visit('https://www.saucedemo.com/')

    // Preenche o campo de usuário
    cy.get('#user-name').type(usuarioValido)

    // Preenche o campo de senha
    cy.get('#password').type(senhaValida)

    // Clica no botão de login
    cy.get('#login-button').click()

    // Valida que a URL contém '/inventory.html' (Products)
    cy.url().should('include', '/inventory.html')

    // Valida que um elemento característico da tela Products está visível (exemplo: título da página)
    cy.contains('span.title', 'Products').should('be.visible')
  })
})