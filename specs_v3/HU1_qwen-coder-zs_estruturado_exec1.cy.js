describe("HU1: COMO UM USUÁRIO JÁ CADASTRADO, DESEJO REALIZAR O LOGIN INFORMANDO O MEU USUÁRIO VÁLIDO E SENHA VÁLIDA NA TELA DE LOGIN PARA ENTRAR NO SISTEMA.", () => {
  it("A) Type the username and password in the fields", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#password").type("secret_sauce")
  })
  it("B) Click the login button", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
  })
  it("C) Check if the correct credentials error message is displayed", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
