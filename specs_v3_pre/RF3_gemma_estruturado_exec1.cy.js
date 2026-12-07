describe("RF3: Invalid User Input", () => {
  it("CA3: deve exibir erro quando o usuário não fornece um nome de usuário válido e uma senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#login-button").click()
    cy.url().should("include", "/invalid-user/username")
  })
})
