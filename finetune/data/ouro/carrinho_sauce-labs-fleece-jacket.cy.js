describe("O produto 'Sauce Labs Fleece Jacket' (jaqueta de fleece) adicionado aparece na tela Your Cart", () => {
  it("deve exibir o produto no carrinho", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-fleece-jacket").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/cart.html")
    cy.get(".inventory_item_name").should("contain", "Sauce Labs Fleece Jacket")
  })
})
