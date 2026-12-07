describe("HU5: Validação do primeiro nome no checkout", () => {
  it("CA8: Deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA8: Deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA8: Deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
})
