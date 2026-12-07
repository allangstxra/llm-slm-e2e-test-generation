describe("Abrir o carrinho sem produtos adicionados mostra o carrinho vazio", () => {
  it("deve exibir o carrinho vazio", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/cart.html")
    cy.get(".cart_item").should("not.exist")
  })
})
