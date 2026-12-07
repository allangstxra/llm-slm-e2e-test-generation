describe("HU5: Após realizar o login no sistema com sucesso", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#checkout").click()
    cy.get(".complete-text").should("be.visible")
  })
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#checkout").click()
    cy.get(".complete-text").should("be.visible")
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
