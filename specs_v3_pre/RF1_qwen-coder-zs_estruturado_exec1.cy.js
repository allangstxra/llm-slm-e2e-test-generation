describe("Login acceptance criterion", () => {
  it("Type username and password correctly", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#password").type("secret_sauce")
  })
  it("Click login button", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
  })
  it("Check if correct credentials error message is displayed", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
