describe("Login", () => {
  it("Valid username / usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
  })
  it("Valid password / senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("Login success and redirected to Products page", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
    cy.get("#login-button").click()
  })
})
