describe("Login sem informar a senha exibe 'Epic sadface: Password is required'", () => {
  it("deve exigir a senha", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Password is required")
  })
})
