describe("RF4: Login com erro e deve exibir 'Epic sadface: Sorry, this user has been locked out'", () => {
  it("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" na tela de login após tentar logar com o nome de usuário bloqueado e a senha cor", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
