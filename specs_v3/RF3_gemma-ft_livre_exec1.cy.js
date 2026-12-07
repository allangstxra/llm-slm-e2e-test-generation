describe("REQUIREMENT: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com o nome de usuário \"invalid_user\".", () => {
  it("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com o nome de usuário \"invalid_user\".", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
