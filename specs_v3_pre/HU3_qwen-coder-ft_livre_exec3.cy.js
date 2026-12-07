describe("HU3: Login com usuário inválido", () => {
  it("CA3: deve apresentar a mensagem ‘Epic sadface: Username and password do not match any user in this service’ ao tentar logar com o usuário invalido e a senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
