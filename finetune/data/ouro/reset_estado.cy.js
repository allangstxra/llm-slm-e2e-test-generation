describe("Reiniciar o estado da aplicação (Reset App State) esvazia o carrinho", () => {
  it("deve esvaziar o carrinho ao reiniciar o estado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get(".shopping_cart_badge").should("contain", "1")
    cy.get("#react-burger-menu-btn").click()
    cy.get("#reset_sidebar_link").click()
    cy.get(".shopping_cart_badge").should("not.exist")
  })
})
