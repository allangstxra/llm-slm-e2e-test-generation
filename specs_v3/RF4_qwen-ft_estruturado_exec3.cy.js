describe("RF4: Login com nome de usuário bloqueado e senha correta", () => {
  it("CA4: deve apresentar a mensagem ‘Epic sadface: Sorry, this user has been locked out’ ao tentar logar com um nome de usuário bloqueado e senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
