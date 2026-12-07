describe("Cancelar o checkout na tela Your Information volta para o carrinho", () => {
  it("deve voltar para o carrinho", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get("#cancel").click()
    cy.url().should("include", "/cart.html")
  })
})
