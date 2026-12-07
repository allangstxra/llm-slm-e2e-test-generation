describe("RF4: Login bloqueado por senha", () => {
  it("CA4: deve impedir que o login ocorra se o usuário estiver bloqueado e tiver uma senha incorreta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
