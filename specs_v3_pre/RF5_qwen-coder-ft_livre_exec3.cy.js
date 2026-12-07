describe("RF5: Exibição de itens listados no carrinho", () => {
  it("CA5.1: deve listar todas as mochilas do usuário ao finalizar a compra.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/cart.html")
    cy.get(".inventory-item").should("contain", "Sauce Labs Backpack")
  })
})
