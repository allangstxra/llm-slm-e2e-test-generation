describe("HU2: Login com senha inválida bloqueia usuário", () => {
  it("CA2: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com a senha incorreta”, ", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
