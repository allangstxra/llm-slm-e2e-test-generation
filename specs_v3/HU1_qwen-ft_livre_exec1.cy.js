describe("HU1: Login com usuário e senha corretos", () => {
  it("CA1: deve levar o usuário para a tela de produtos ao logar com o usuário e senha corretos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
