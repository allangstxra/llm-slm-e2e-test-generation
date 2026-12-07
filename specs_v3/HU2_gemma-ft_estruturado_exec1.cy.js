describe("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com a senha correta.", () => {
  it("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com a senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
