describe("HU1: Login com usuário válido e senha válidas", () => {
  it("CA1: deve realizar o login com sucesso", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA1: deve direcionar ao “Products” tela", () => {
    cy.visit("https://www.saucedemo.com")
    cy.url().should("include", "/inventory.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
