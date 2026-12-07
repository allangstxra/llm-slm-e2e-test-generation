describe("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com \"standard_user\"", () => {
  it("CA2: deve apresentar o erro \"Epic sadface: Username and password do not match any user in this service\" ao tentar logar com \"standard_user\": \"username\":", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
