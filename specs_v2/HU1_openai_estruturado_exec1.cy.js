describe("HU1: Login com usuário e senha válidos", () => {
  it("CA1: deve efetuar login com sucesso e direcionar para a tela Products", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
