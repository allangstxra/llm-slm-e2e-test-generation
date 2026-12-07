describe("Adicionar o produto 'Sauce Labs Fleece Jacket' (jaqueta de fleece) ao carrinho atualiza o contador para 1", () => {
  it("deve exibir 1 item no contador", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-fleece-jacket").click()
    cy.get(".shopping_cart_badge").should("contain", "1")
  })
})
