describe("RF4: Login com um nome de usuário bloqueado e uma senha válida", () => {
  it("CA4: deve exibir mensagem 'Sorry, this user has been locked out'", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Sorry, this user has been locked out")
  })
})
