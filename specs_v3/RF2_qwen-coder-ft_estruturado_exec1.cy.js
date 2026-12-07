describe("RF2: Login sem autenticação", () => {
  it("CA2: deve mostrar a mensagem \"Epic sadface: Username and password do not match any user in this service\" quando o usuário tentar logar com nome de usu", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
