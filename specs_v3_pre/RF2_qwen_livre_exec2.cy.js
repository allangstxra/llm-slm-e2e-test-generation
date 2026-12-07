describe("RF2: Login with valid credentials", () => {
  it("CA2: deve exibir mensagem de erro de usuário bloqueado ao tentar login com um nome de usuário válido e senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
