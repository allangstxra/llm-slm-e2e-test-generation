describe("HU3: Login sem usuário válido", () => {
  it("CA3: deve mostrar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com informações incorretas.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
