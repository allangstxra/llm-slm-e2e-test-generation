describe("HU2: Validação do primeiro nome no checkout", () => {
  it("CA2: deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#login-button").click()
    cy.url().should("include", "/error-message-container/error-message-container")
  })
})
