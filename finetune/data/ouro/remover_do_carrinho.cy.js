describe("Remover a mochila na tela do carrinho deixa o carrinho vazio", () => {
  it("deve remover o item do carrinho", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#remove-sauce-labs-backpack").click()
    cy.get(".cart_item").should("not.exist")
  })
})
