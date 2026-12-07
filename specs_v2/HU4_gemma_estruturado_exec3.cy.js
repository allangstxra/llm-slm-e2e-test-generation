describe("HU4: How to Block an Account", () => {
  it("CA4: should display error message when login fails", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/error-message-container/error-message-container")
  })
})
