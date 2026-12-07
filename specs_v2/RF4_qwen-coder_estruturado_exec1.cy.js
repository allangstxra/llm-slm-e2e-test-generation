describe("RF4: Bloqueio de usuários", () => {
  it("CA4: deve bloquear usuário bloqueado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
    cy.url().should("include", "/inventory.html")
  })
})
