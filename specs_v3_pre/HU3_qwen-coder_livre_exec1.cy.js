describe("HU3: Verificação de erro ao realizar login inválido", () => {
  it("CA3: deve visualizar uma mensagem de erro ao realizar o login inválido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
