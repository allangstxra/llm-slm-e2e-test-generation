describe("RF1: Login com nome e senha", () => {
  it("CA1: deve exibir a tela \"Products\" após o login com os dados informados.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
