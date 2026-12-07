describe("RF2: O sistema não deverá permitir que os usuários efetuem o login informando um nome de usuário válido e uma senha inválida na tela de login.", () => {
  it("CA2: deve exibir mensagem de erro de credenciais inválidas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/error-message-container/error-message-container")
  })
})
