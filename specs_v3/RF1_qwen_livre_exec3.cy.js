describe("RF1: Login com nome de usuário válido e senha válida", () => {
  it("CA1: deve permitir login com nome de usuário válido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
