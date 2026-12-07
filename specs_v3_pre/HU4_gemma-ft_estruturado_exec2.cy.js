describe("HU4: Login com senha incorreta", () => {
  it("CA4: deve mostrar a mensagem 'Epic sadface: Sorry, this user has been locked out' ao tentar logar com a senha inválida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
