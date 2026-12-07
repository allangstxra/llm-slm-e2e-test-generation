describe("HU4: Exibição de erro ao tentar logar bloqueado", () => {
  it("CA4: deve apresentar a mensagem \"Epic sadface: Sorry, this user has been locked out\" quando o usuário for bloqueado e tentar logar com a senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
