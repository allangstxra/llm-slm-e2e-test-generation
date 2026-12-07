describe("RF5: Compra com sucesso", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").should("contain", "All products available for purchase")
  })
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").should("contain", "All products selected for purchase")
  })
  it("CA5.3: deve permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get("#checkout").should("contain", "Checkout")
  })
})
