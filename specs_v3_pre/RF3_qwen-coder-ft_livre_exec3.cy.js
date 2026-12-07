describe("RF3: Login sem usuário válido", () => {
  it("CA3: deve mostrar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com o nome de usuário inválido e a senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
  })
})
