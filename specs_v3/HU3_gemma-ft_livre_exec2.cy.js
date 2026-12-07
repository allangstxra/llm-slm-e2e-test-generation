describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com a senha 'secret_sauce'", () => {
  it("CA3: deve apresentar o erro \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com a senha 'secret_sauce'.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("secret_sauce")
    cy.get("#password").type("secret_sauce")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
