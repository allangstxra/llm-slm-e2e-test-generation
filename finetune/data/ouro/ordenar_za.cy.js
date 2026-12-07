describe("Ordenar a lista de produtos por 'Name (Z to A)'", () => {
  it("deve ordenar por Name (Z to A)", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".product_sort_container").select("Name (Z to A)")
    cy.get(".active_option").should("contain", "Name (Z to A)")
  })
})
