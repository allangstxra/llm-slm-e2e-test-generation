describe("HU2: Login com erro ao usar senha inválida", () => {
  it("CA2: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com usuário válido e senha", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
