describe("Teste de Login", () => {
  it("1. Type username and password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#login-button").click()
  })
  it("2. Check if the login button is visible", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("be.visible")
  })
  it("3. Type a wrong username and password", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário bloqueado")
    cy.get("#login-button").click()
  })
})
