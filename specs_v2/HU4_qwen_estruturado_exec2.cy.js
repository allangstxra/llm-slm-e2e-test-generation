describe("HU4: Login de um usuário bloqueado", () => {
  it("CA4: deve exibir uma mensagem de erro ao tentar logar com o usuário válido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Sorry, this user has been locked out")
  })
})
