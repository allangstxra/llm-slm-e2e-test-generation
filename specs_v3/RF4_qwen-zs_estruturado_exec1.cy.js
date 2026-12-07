describe("Login", () => {
  it("Type username field", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
  })
  it("Type password field", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("secret_sauce")
  })
  it("Click login button", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
  })
})
