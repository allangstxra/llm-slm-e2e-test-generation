describe("RF2: Login inválido", () => {
  it("CA2: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com um nome de usuário e a", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
