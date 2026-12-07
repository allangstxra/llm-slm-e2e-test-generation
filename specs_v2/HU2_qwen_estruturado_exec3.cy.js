describe("HU2: Verificar erro de login após um usuário já cadastrado", () => {
  it("CA2: deve exibir mensagem de erro ao tentar logar com uma senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
