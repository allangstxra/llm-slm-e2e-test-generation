describe("HU3: Exibir erro ao tentar logar sem senha", () => {
  it("CA3: deve mostrar \"Epic sadface: Username and password do not match any user in this service\" em caso de login com senha inválida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
