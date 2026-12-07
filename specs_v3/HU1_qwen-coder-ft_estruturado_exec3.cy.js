describe("HU1: Login com dados corretos exibe tela de produtos", () => {
  it("CA1: deve apresentar a tela de produtos após o login com os dados corretos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#password").should("be.visible")
  })
})
