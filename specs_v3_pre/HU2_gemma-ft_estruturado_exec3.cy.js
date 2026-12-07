describe("HU2: Exibir erro ao tentar logar sem senha", () => {
  it("CA2: deve mostrar a mensagem 'Epic sadface: Username and password do not match any user in this service' quando o login não for feito com senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
