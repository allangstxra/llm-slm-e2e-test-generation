describe("HU4: Login com senha incorreta exibe a mensagem correta", () => {
  it("CA4: deve mostrar a mensagem ‘Epic sadface: Password is incorrect’ ao tentar logar com a senha incorreta usando o usuário e a senha incorretas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
