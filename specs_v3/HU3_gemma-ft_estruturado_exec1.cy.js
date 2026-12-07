describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login após tentar usar a senha correta.", () => {
  it("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
