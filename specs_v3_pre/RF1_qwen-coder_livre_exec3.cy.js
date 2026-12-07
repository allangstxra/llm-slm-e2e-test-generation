describe("RF1: Login", () => {
  it("CA1: deve permitir que os usuários efetuem o login informando um nome de usuário válido e uma senha válida na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
