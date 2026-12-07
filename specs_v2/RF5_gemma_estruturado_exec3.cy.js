describe("RF5: O sistema deverá permitir que o usuário realize uma compra com sucesso.", () => {
  it("CA5.1: Após realizar o login no sistema com sucesso, conforme RF, o sistema deverá exibir, na tela “Products”, todos os produtos disponíveis para queo", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").type("Todos os produtos disponíveis para queo")
    cy.get("#last-name").type("Todos os produtos disponíveis para queo")
  })
  it("CA5.2: O sistema deverá exibir, na tela “Your Cart”, todos os produtos selecionados pelo cliente na tela de produtos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("Todos os produtos selecionados pelo cliente na tela de的产品")
    cy.get("#postal-code").type("Todos os produtos selecionados pelo cliente na tela de的产品")
  })
  it("CA5.3: O sistema deverá permitir que o usuário faça o checkout da compra.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").type("Todos os produtos selecionados pelo cliente na tela de的产品")
    cy.get("#last-name").type("Todos os produtos selecionados pelo cliente na tela de的产品")
  })
})
