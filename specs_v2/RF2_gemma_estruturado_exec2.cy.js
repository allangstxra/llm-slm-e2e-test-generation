describe("RF2: Login (URL: /)", () => {
  it("CA2: deve exibir erro quando o usuário não informa um nome de usuário válido e uma senha inválida na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/login")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Error: Username and password do not match any user in this service")
  })
})
