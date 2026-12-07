describe("HU3: Login inválido", () => {
  it("CA3: deve exibir mensagem de erro ao tentar realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA3: deve exibir mensagem de erro ao tentar realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA3: deve exibir mensagem de erro ao tentar realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
})
