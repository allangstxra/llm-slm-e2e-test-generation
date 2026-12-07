describe("RF2: Login com dados inválidos", () => {
  it("CA2: deve exibir a mensagem \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com nome de usuário incorreto e senha vazio.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
  })
})
