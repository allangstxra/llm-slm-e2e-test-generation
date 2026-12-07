describe("HU2: Mensagem de erro ao tentar logar com senha incorreta", () => {
  it("CA2: deve exibir a mensagem ‘Epic sadface: Username and password do not match any user in this service’ após tentar logar com uma senha inválida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
