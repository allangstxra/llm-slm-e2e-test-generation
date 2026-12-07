describe("RF1: Login corretivo", () => {
  it("CA1: deve redirecionar o usuário ao “Products” após logar com nome de usuário e senha corretos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
