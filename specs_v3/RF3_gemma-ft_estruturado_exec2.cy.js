describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login quando o usuário tenta logar sem um nome", () => {
  it("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login ao tentar logar sem um nome", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
