describe("HU1: Login com informações corretas", () => {
  it("CA1: deve exibir o nome do usuário na tela de login após o login com as informações corretas.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get(".login-button").click()
    cy.url().should("include", "/products")
  })
})
