describe("Teste de Login", () => {
  it("Type username and password correctly", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário")
    cy.get("#login-button").click()
  })
  it("Check if login button is visible and clickable", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get(".error-message-container").should("be.visible")
  })
  it("Type incorrect username and password correctly", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("usuário inválido")
    cy.get("#login-button").click()
  })
})
