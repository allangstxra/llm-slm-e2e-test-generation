describe("HU3: Mensagem de erro ao realizar login inválida", () => {
  it("CA3: deve visualizar uma mensagem de erro ao realizar o login inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
