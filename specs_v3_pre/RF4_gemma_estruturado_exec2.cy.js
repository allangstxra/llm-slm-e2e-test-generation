describe("RF4: O sistema não deverá permitir que os usuários efetuem o login informando um nome de usuário bloqueado e uma senha válida na tela de login.", () => {
  it("CA4: deve exibir mensagem de erro de usuário bloqueado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/error-message-container/error-message-container")
  })
})
