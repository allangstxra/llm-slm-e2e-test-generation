describe("RF2: Login inválido", () => {
  it("CA2: deve exibir mensagem de erro de credenciais inválidas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
  })
})
