describe("HU1: Login com informações válidas", () => {
  it("CA1: deve exibir o nome do usuário na tela de login ao tentar logar com informações válidas.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
