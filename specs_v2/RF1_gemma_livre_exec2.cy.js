describe("HU8: Validação do primeiro nome no checkout", () => {
  it("CA1: deve exibir erro quando o primeiro nome não é informado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-bike-light").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get("#last-name").type("Silva")
    cy.get("#postal-code").type("01001-000")
    cy.get("#continue").click()
    cy.get(".error-message-container").should("contain", "Error: First Name is required")
  })
});
