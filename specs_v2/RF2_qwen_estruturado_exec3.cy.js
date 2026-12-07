describe("RF2: Login com nome de usuário válido e senha inválida", () => {
  it("CA2: deve exibir mensagem 'Epic sadface: Username and password do not match any user in this service'", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
