describe("CA4: Logar com senha não válida deve mostrar a mensagem 'Epic sadface: Sorry, this user has been locked out' ao tentar logar com a senha não válida.", () => {
  it("CA4: deve exibir a mensagem 'Epic sadface: Sorry, this user has been locked out' ao tentar logar com a senha não válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
