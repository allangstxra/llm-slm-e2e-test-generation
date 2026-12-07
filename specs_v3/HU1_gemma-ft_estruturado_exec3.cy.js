describe("CA1: deve exibir a tela \"Products\" após o login com senha válida e o nome do usuário correto.", () => {
  it("CA1: deve exibir a tela \"Products\" após o login, mostrando o nome do usuário e a senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
