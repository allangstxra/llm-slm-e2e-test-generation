describe("Voltar do carrinho para a lista de produtos pelo item 'All Items' do menu", () => {
  it("deve voltar para a lista de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/cart.html")
    cy.get("#react-burger-menu-btn").click()
    cy.get("#inventory_sidebar_link").click()
    cy.url().should("include", "/inventory.html")
  })
})
