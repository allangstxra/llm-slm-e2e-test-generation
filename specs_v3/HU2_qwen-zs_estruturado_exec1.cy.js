describe("HU2", () => {
  it("Login with valid username and invalid password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
  it("Login with invalid username and valid password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
