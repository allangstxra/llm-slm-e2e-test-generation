describe("RF3: Login com usuário inválido", () => {
  it("CA3: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com o nome de usuário invá", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
