describe("RF4: Login com usuário bloqueado não deve ser permitido", () => {
  it("CA4: deve exibir mensagem de usuário bloqueado ao tentar login com usuário bloqueado e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
