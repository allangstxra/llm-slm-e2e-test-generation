describe("RF1: Login com nome de usuário e senha", () => {
  it("CA1: deve exibir o nome de usuário na tela de login e a senha no campo de login.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
