describe("HU3: Login inválido retorna erro", () => {
  it("CA3: deve mostrar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com usuário e senha incorretí", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
