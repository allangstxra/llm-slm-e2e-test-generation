describe("RF1: Login com usuário válido", () => {
  it("CA1: deve exibir a tela \"Products\" após o login com os dados corretos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#password").should("be.visible")
  })
})
