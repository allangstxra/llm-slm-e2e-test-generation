describe("RF4: Login inválido com senha válida", () => {
  it("CA4: deve apresentar a mensagem ‘Epic sadface: Sorry, this user has been locked out’ ao tentar logar com nome de usuário bloqueado e senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
