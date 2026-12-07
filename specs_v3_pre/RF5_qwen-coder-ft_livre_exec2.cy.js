describe("RF5: Exibição do produto selecionado no checkout", () => {
  it("CA5.6: deve exibir o nome \"Sauce Labs Backpack\" na tela \"Your Information\" após o checkout.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".inventory-item").should("contain", "Sauce Labs Backpack")
  })
})
