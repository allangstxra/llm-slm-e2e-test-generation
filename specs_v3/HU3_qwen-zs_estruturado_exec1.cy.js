describe("HU3", () => {
  it("Login with valid credentials", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("valid_user")
    cy.get("#login-button").click()
  })
  it("Login with invalid credentials", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("invalid_user")
    cy.get("#login-button").click()
  })
  it("Wrong credentials error message", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
