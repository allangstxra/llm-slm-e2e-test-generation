describe("RF1: Login com credenciais válidas", () => {
  it("CA1: deve efetuar login com sucesso e redirecionar para a tela de Products", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
