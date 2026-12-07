describe("RF3: Invalid username and password", () => {
  it("CA3: deve exibir erro quando o usuário não fornece um nome de usuário válido e uma senha válida na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/invalid-username-and-password")
  })
})
