describe("Ordenar a lista de produtos por 'Name (A to Z)'", () => {
  it("deve ordenar por Name (A to Z)", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".product_sort_container").select("Name (A to Z)")
    cy.get(".active_option").should("contain", "Name (A to Z)")
  })
})
