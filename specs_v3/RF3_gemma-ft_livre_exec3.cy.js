describe("CA3: Login com nome de usuário inválido deve exibir \"Epic sadface: Username and password do not match any user in this service\"", () => {
  it("CA3: deve apresentar o erro ao tentar logar com um nome de usuário inválido.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
