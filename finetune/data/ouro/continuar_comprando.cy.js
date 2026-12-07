describe("Voltar do carrinho para os produtos pelo botão Continue Shopping", () => {
  it("deve voltar para a lista de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#continue-shopping").click()
    cy.url().should("include", "/inventory.html")
  })
})
