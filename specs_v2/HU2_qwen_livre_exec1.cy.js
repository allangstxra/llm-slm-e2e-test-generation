describe("HU2: Visualização de erro ao realizar login", () => {
  it("CA2: deve exibir mensagem de erro quando o usuário já está cadastrado e a senha é inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
