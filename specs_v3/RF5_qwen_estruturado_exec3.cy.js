describe("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").type("Silva")
    cy.get("#last-name").type("João")
    cy.get("#postal-code").type("01001-000")
    cy.get("#continue").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#back-to-products").click()
    cy.get(".complete-text").should("be.visible")
  })
})
