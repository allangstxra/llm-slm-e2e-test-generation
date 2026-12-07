describe("RF2: Login não deve ser permitido com senha inválida", () => {
  it("CA2: deve exibir mensagem de erro e não logar com senha inválida para usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
    cy.get("#login-button").should("be.visible")
  })
})
