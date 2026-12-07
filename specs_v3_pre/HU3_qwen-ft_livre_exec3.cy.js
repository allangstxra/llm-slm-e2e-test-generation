describe("HU3: Mensagem de erro ao tentar logar com usuário inválido", () => {
  it("CA3: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com uma senha incorreta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
