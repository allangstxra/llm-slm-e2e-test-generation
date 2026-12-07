describe("HU5: Como um usuário cadastrado", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#first-name").type("Silva")
  })
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#last-name").type("Silva")
  })
  it("CA5.3: permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#first-name").type("Silva")
  })
})
