describe("RF5: Login e Checkout", () => {
  it("CA5.1: deve exibir todos os produtos selecionados pelo usuário na tela \"Products\" após logar com sucesso.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.url().should("include", "/inventory.html")
    cy.get(".complete-header").should("contain", "Thank you for your order!")
  })
})
