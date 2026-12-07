describe("RF3: Login com nome de usuário inválido e senha válida", () => {
  it("CA3: deve exibir mensagem 'Epic sadface: Username and password do not match any user in this service'", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
