describe("RF3: Login com usuário inválido", () => {
  it("CA3: não deve efetuar login e exibir mensagem de erro para usuário inválido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
