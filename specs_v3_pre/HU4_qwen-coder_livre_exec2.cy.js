describe("HU4: Verificação de erro ao realizar login", () => {
  it("CA4: deve visualizar uma mensagem de erro ao realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
