describe("RF1: Validating User Login", () => {
  it("CA1: should display error message when username and password do not match", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/login")
  })
})
