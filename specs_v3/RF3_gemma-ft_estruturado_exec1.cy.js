describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário inválido e senha.", () => {
  it("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário inválido e senha.\"", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
