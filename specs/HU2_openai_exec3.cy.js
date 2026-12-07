describe('HU2 - Login com senha inválida', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/')
  })

  it('Deve exibir mensagem de erro ao tentar logar com senha inválida', () => {
    // Preenche o campo de usuário com um usuário válido
    cy.get('#user-name').type('standard_user')

    // Preenche o campo de senha com uma senha inválida
    cy.get('[data-test="password"]').type('senha_invalida')

    // Clica no botão de login
    cy.get('[data-test="login-button"]').click()

    // Valida que a mensagem de erro correta é exibida
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Epic sadface: Username and password do not match any user in this service')

    // Valida que o usuário permanece na tela de login (não houve redirecionamento)
    cy.url().should('include', '/')
    cy.get('#user-name').should('be.visible')
  })
})