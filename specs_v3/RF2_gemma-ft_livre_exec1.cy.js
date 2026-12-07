describe("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário e senha inválidos.", () => {
  it("CA2: deve apresentar o erro \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com um nome de usuário e senha inválidos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
