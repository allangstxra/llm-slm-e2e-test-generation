describe("RF3: Login com nome de usuário inválido não deve ser permitido", () => {
  it("CA3: deve exibir mensagem de erro ao tentar login com usuário inválido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
