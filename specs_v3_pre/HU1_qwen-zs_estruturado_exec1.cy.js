describe("HU1", () => {
  it("Login with valid credentials", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
  })
  it("Verify login success message", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
  it("Login with invalid credentials", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
  })
})
