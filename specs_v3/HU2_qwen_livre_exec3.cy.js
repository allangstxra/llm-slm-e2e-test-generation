describe("HU2: Visualizar erro de login com usuário válido e senha inválida", () => {
  it("CA2: deve exibir mensagem de erro ao tentar realizar o login com um usuário válido e uma senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
