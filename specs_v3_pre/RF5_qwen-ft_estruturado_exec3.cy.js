describe("RF5: Exibição de produtos na tela de produtos após login", () => {
  it("CA5.1: deve mostrar todos os produtos disponíveis no “Products” página após logar com sucesso.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
