describe("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").type("Silva")
    cy.get("#last-name").type("João")
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#back-to-products").click()
  })
})
