describe("Clicar em Login com usuário e senha vazios exibe 'Epic sadface: Username is required'", () => {
  it("deve exigir as credenciais", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username is required")
  })
})
