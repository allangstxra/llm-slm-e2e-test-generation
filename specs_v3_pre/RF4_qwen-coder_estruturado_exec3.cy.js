describe("RF4: Login bloqueado", () => {
  it("CA4: deve exibir mensagem de erro quando o nome de usuário é bloqueado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#login-button").click()
  })
})
