describe("CA5.1", () => {
  it("Verifica se o sistema exibe todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
  })
  it("Verifica se o sistema exibe todos os produtos selecionados pelo cliente na tela de produtos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#first-name").clear()
    cy.get("#last-name").clear()
    cy.get("#postal-code").clear()
  })
  it("Verifica se o sistema exibe todos os produtos selecionados pelo cliente na tela de produtos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#shopping_cart_container").click()
  })
})
