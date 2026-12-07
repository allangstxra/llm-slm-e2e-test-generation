describe("HU5: Compra online", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#first-name").type("João")
  })
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#last-name").type("Maria")
  })
  it("CA5.3: permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#checkout").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#first-name").type("João")
  })
})
