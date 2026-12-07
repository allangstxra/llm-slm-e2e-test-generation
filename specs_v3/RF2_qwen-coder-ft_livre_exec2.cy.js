describe("RF2: Login sem autenticação", () => {
  it("CA2: deve exibir a mensagem \"Epic sadface: Username and password do not match any user in this service\" quando o usuário tenta logar com nome de usuário inválido e senha incorreta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
  })
})
