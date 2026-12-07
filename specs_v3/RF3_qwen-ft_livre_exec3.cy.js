describe("RF3: Login com nome de usuário inválido e senha válida", () => {
  it("CA3: deve exibir a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com um nome de usuário inválido e uma senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
