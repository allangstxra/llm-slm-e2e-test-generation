describe("Ordenar a lista de produtos por 'Price (low to high)'", () => {
  it("deve ordenar por Price (low to high)", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".product_sort_container").select("Price (low to high)")
    cy.get(".active_option").should("contain", "Price (low to high)")
  })
})
