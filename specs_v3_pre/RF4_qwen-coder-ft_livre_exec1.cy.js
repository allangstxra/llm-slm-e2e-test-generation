describe("RF4: Login bloqueado por nome de usuário", () => {
  it("CA4: deve impedir que o login ocorra se o usuário estiver bloqueado e tiver uma senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })
})
