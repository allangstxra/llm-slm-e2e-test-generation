describe("Abrir os detalhes do produto 'Sauce Labs Backpack' (mochila) mostra o nome e o preço $29.99", () => {
  it("deve exibir os detalhes do produto", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#item_4_title_link").click()
    cy.url().should("include", "/inventory-item.html")
    cy.get(".inventory_details_name").should("contain", "Sauce Labs Backpack")
    cy.get(".inventory_details_price").should("contain", "29.99")
  })
})
