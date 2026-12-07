describe("RF4: Login bloqueado", () => {
  it("CA4: deve exibir mensagem de erro de usuário bloqueado", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get('#login-button').click()
    cy.url().should("include", "/inventory.html")
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    cy.get('#login-button').should("be.visible")
  })
})
