describe("Remover o produto 'Sauce Labs Fleece Jacket' (jaqueta de fleece) na lista de produtos esvazia o contador", () => {
  it("deve remover o produto do carrinho", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-fleece-jacket").click()
    cy.get("#remove-sauce-labs-fleece-jacket").click()
    cy.get(".shopping_cart_badge").should("not.exist")
  })
})
