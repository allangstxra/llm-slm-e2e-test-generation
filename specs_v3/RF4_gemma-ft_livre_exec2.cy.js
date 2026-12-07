describe("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" ao tentar logar com o nome de usuário \"usuario\".", () => {
  it("CA4: deve apresentar \"Epic sadface: Sorry, this user has been locked out\" ao tentar logar com o nome de usuário \"usuario\".", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuario")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
