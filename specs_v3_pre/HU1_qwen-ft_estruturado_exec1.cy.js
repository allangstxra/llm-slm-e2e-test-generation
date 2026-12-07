describe("HU1: Login com usuário e senha corretos", () => {
  it("CA1: deve exibir a lista de produtos ao logar com o usuário \"standard_user\" e a senha \"secret_sauce\"", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
