describe("RF2: Login incorreto", () => {
  it("CA2: deve apresentar a mensagem de erro ao tentar logar com um nome de usuário válido e senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
