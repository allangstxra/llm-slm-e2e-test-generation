describe("HU1: Login com usuário já cadastrado", () => {
  it("CA1: deve realizar o login com sucesso e irá direcionar o usuário para a tela ‘Products’", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
