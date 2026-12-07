describe("CA1: deve exibir a mensagem 'Login com senha válida' na tela de login ao tentar acessar \"Products\".", () => {
  it("CA1: deve exibir a mensagem 'Login com senha válida' na tela de login ao tentar acessar \"Products\".", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
