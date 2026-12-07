describe("RF2: Login incorreto deve apresentar erro", () => {
  it("CA2: deve mostrar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com um nome de usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
