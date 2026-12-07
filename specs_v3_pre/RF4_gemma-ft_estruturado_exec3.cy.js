describe("RF4: Login com erro", () => {
  it("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" ao tentar logar com o nome de usuário bloqueado e senha inválida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
