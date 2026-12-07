describe("HU3: Login com nome inválido e senha válida", () => {
  it("CA3: deve exibir mensagem de erro de credenciais inválidas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").text: "Epic sadface: Username and password do not match any user in this service"
  })
})
