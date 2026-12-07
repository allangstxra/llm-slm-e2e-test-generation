describe("HU5: Após finalizar a compra", () => {
  it("CA5.1: deve exibir a mensagem 'Thank you for your order!' para confirmar o pagamento e o envio da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#finish").click()
  })
  it("CA5.2: deve exibir a mensagem 'Your order has been dispatched' para confirmar o pagamento e o envio da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").click()
    cy.get(".complete-header").should("contain", "Your order has been dispatched")
  })
  it("CA5.3: permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").type("Silva")
    cy.get("#last-name").type("João")
    cy.get("#postal-code").type("01001-000")
    cy.get("#continue").click()
    cy.get(".complete-header").should("be.visible")
  })
})
