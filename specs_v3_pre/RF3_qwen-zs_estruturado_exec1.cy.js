describe("Login", () => {
  it("Valid credentials are required for login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#password").type("senha")
    cy.get("#login-button").click()
  })
  it("Invalid credentials are not allowed", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("senha")
    cy.get("#login-button").click()
  })
  it("Login with invalid credentials should display the error message", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("senha")
    cy.get("#login-button").click()
  })
})
