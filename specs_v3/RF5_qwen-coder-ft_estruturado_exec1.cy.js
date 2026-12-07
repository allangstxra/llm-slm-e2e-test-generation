describe("RF5: Exibição de todas as mochilas ao logar", () => {
  it("CA5.1: deve listar todas as mochilas ao logar com o usuário 'standard_user' e a senha 'secret_sauce'.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
    cy.url().should("include", "/inventory.html")
    cy.get(".error-message-container").should("contain", "")
    cy.get(".complete-header").should("contain", "Thank you for your order!")
  })
})
