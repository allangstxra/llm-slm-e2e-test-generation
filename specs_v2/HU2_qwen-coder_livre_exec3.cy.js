describe("HU2: Verificação de erro ao realizar login", () => {
  it("CA2: deve visualizar uma mensagem de erro ao realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").click()
    cy.url().should("include", "/inventory.html")
    cy.get('#shopping_cart_container').click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
