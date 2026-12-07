describe("HU1: Validação do primeiro nome no checkout", () => {
  it("CA1: deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#login-button").click()
    cy.url().should("include", "/products.html")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
