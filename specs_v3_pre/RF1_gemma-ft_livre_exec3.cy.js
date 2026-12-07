describe("RF1: Login com nome de usuário e senha", () => {
  it("CA1: deve exibir \"Epic sadface: Username and password do não corresponderem\" na tela de login ao tentar usar o nome de usuário e senha inválidos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do não corresponderem")
  })
})
