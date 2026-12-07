describe("HU1: Login com usuário válido e senha válida", () => {
  it("CA1: deve realizar o login com sucesso", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("CA2: deve direcionar ao “Products” tela", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").should("contain", "/inventory.html")
    cy.url().should("include", "/inventory.html")
    cy.get("#login-button").click()
  })
  it("CA3: deve direcionar ao “Your Cart” tela", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").should("contain", "/cart.html")
    cy.url().should("include", "/cart.html")
    cy.get("#login-button").click()
  })
})
