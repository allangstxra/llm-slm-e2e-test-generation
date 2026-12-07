describe("HU4: Mensagem de erro para usuário bloqueado", () => {
  it('CA4: deve exibir mensagem "Epic sadface: Sorry, this user has been locked out." ao tentar login com usuário bloqueado', () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
