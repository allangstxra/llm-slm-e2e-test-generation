describe("Sair do sistema pelo menu lateral (Logout) e voltar à tela de login", () => {
  it("deve encerrar a sessão", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#react-burger-menu-btn").click()
    cy.get("#logout_sidebar_link").click()
    cy.get("#login-button").should("be.visible")
  })
})
