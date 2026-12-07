describe("Login acceptance criterion", () => {
  it("Step 1: Type username and password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#password").type("senha")
  })
  it("Step 2: Click login button", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
  })
  it("Step 3: Check if the wrong credentials error message is displayed", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
