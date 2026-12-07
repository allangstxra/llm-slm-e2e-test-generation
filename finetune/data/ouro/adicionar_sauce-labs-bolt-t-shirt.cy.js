describe("Adicionar o produto 'Sauce Labs Bolt T-Shirt' (camiseta Bolt) ao carrinho atualiza o contador para 1", () => {
  it("deve exibir 1 item no contador", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-bolt-t-shirt").click()
    cy.get(".shopping_cart_badge").should("contain", "1")
  })
})
