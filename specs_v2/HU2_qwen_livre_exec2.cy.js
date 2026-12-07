describe("HU2: Visualizar erro ao realizar login com usuário já cadastrado", () => {
  it("CA2: deve exibir mensagem de erro ao tentar logar com usuário já registrado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
