describe("Adicionar a mochila e a lanterna ao carrinho atualiza o contador para 2", () => {
  it("deve exibir 2 itens no contador", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#add-to-cart-sauce-labs-bike-light").click()
    cy.get(".shopping_cart_badge").should("contain", "2")
  })
})
