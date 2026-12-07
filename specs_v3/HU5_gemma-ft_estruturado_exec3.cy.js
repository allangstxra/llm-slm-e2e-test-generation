describe("CA5.1: deve exibir todos os produtos selecionados pelo usuário na tela \"Products\" ao tentar fazer o login.", () => {
  it("CA5.1: deve mostrar todos os produtos selecionados pelo usuário na tela \"Products\" ao tentar fazer o login.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".complete-header").should("contain", "Thank you for your order!")
  })
})
