describe("HU3: Login com senha incorreta exibe erro de senha", () => {
  it("CA3: deve mostrar a mensagem ‘Epic sadface: Password is incorrect’ ao tentar logar com a senha incorreta", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Password is incorrect")
  })
})
