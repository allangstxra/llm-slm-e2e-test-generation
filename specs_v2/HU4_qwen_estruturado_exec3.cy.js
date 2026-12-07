describe("HU4: Usuário bloqueado visualizando erro de login", () => {
  it("CA4: deve exibir mensagem de erro ao tentar logar com usuário e senha válidos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Sorry, this user has been locked out")
  })
})
