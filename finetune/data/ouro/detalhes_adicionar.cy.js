describe("Adicionar um produto ao carrinho a partir da página de detalhes", () => {
  it("deve adicionar o produto pela página de detalhes", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#item_0_title_link").click()
    cy.get("#add-to-cart").click()
    cy.get(".shopping_cart_badge").should("contain", "1")
    cy.get("#remove").should("be.visible")
  })
})
