describe("Login sem informar o nome de usuário exibe 'Epic sadface: Username is required'", () => {
  it("deve exigir o nome de usuário", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username is required")
  })
})
