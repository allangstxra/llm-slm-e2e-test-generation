describe("Login (URL: /)", () => {
  it("1", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#login-button").click()
  })
  it("2", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
  it("3", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#add-to-cart-sauce-labs-backpack").click()
  })
})
