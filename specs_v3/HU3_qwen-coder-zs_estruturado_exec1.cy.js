describe("HU3: COMO UM usuário já cadastrado, DESEJO visualizar uma mensagem de erro ao realizar o login informando um usuário inválido uma senha válida PARAque", () => {
  it("Type username and password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#login-button").click()
  })
  it("Check for wrong credentials error message", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
  it("Type invalid username", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário inválido")
  })
})
