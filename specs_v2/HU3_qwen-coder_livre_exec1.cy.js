describe("HU3: Verificação de erro ao realizar login", () => {
  it("CA3: deve visualizar uma mensagem de erro ao realizar o login informando um usuário inválido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get('#logout_sidebar_link').click()
    cy.get('#react-burger-menu-btn').click()
    cy.get("#login-button").should("be.visible")
  })
})
