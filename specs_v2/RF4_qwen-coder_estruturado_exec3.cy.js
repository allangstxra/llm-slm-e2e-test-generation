describe("RF4: Login bloqueado", () => {
  it("CA4: deve impedir que os usuários efetuem o login informando um nome de usuário bloqueado e uma senha válida na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
    cy.get("#user-name").should("not.exist")
  })
})
