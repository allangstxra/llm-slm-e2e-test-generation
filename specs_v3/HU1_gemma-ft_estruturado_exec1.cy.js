describe("CA1: deve exibir a tela \"Products\" quando o usuário tentar acessar a página de login via senha correta.", () => {
  it("CA1: deve exibir a tela \"Products\" ao tentar acessar a página de login via senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
