describe("RF5: Exibição de produtos na tela de checkout", () => {
  it("CA5.2: deve mostrar todos os produtos disponíveis no \"Products\" página após logar.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
