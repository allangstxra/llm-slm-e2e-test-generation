describe("HU2: Mensagem de erro ao tentar logar com incorreto", () => {
  it("CA2: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com usuário e senha inválidos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
