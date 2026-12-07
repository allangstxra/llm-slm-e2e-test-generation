describe("HU4: Usuário bloqueado", () => {
  it("CA4: deve exibir mensagem de erro ao tentar logar com usuário válido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Sorry, this user has been locked out.")
  })
})
