describe("HU3: Verificar erro de usuário inválido ao realizar login", () => {
  it("CA3: deve exibir mensagem de erro quando o usuário inválido e senha válida são informados", (done) => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
    done();
  })
})
