describe("Login", () => {
  it("Valid username / usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
  })
  it("Invalid password / senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
  })
  it("Login with invalid credentials", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
  })
})
