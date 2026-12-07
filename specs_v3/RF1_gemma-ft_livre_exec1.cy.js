describe("REQ1: deve exibir o nome de usuário e senha na tela de login ao tentar acessar \"standard_user\"", () => {
  it("CA1: deve mostrar o nome de usuário e senha na tela de login ao tentar acessar \"standard_user\".", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
