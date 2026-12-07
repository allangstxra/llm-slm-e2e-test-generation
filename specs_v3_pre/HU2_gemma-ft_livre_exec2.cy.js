describe("HU2: Exibir erro ao tentar logar sem senha", () => {
  it("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" como mensagem de erro ao tentar logar com a senha inválida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
