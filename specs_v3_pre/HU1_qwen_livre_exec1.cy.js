describe("HU1: Login com usuário já cadastrado", () => {
  it("CA1: deve realizar o login com um usuário válido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
