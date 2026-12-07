describe("RF1: Login com sucesso", () => {
  it("CA1: deve efetuar o login com sucesso e irá direcionar o usuário para a tela ‘Products ’", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
