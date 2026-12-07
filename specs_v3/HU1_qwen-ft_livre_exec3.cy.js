describe("HU1: Login com usuário e senha corretos", () => {
  it("CA1: deve levar o usuário para a página de produtos após logar com o usuário correto e senha válido.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
  })
})
