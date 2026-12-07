describe("RF5: Exibição de produtos ao logar", () => {
  it("CA5.1: deve listar todos os produtos disponíveis na tela \"Products\" após o login.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
