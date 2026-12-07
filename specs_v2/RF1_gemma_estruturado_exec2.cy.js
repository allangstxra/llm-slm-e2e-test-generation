describe("RF1: O sistema deverá permitir que os usuários efetuem o login informando um nome de usuário válido e uma senha válida na tela de login.", () => {
  it("CA1: deve exibir erro quando o usuário não fornece um nome de usuário válido e uma senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/products.html")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Error: Username and password do not match any user in this service")
  })
})
