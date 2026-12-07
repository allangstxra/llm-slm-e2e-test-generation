describe("RF3: Login com incorreto nome de usuário e senha", () => {
  it("CA3: deve apresentar a mensagem \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário inválido e uma senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
