describe("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" em caso de login com senha incorreta.", () => {
  it("CA3: deve mostrar \"Epic sadface: Username and password do not match any user in this service\" em caso de login com senha incorreta.: AssertionError: {", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
