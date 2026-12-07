describe("HU2: Exibição de erro ao logar com senha inválida", () => {
  it("CA2: deve apresentar a mensagem \"Epic sadface: Password is incorrect\" quando o usuário tenta logar com a senha incorreta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Password is incorrect")
  })
})
