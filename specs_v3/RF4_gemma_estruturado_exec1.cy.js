describe("RF4: Login pelo menu lateral", () => {
  it("CA4: deve exibir erro quando o usuário não informa um nome de usuário bloqueado e uma senha válida na tela de login:", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/login")
  })
})
