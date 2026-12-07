describe("Ordenar a lista de produtos por 'Price (high to low)'", () => {
  it("deve ordenar por Price (high to low)", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".product_sort_container").select("Price (high to low)")
    cy.get(".active_option").should("contain", "Price (high to low)")
  })
})
