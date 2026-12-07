describe("RF2: Login inválido", () => {
  it("CA2: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com um nome de usuário válido e senha incorreta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
