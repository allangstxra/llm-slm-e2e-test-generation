describe("RF4: Login com nome de usuário bloqueado", () => {
  it("CA4: deve exibir mensagem de erro de usuário bloqueado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
