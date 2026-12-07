describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário inválido.", () => {
  it("CA3: deve apresentar o erro 'Timed out retrying after 6000ms: expected '<div.error-message-container>'.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
