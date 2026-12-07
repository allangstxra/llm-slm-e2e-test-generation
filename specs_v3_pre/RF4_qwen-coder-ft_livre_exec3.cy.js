describe("RF4: Login bloqueado por nome de usuário", () => {
  it("CA4: deve impedir que o login seja realizado com um nome de usuário bloqueado e senha válida.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("locked_out_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
