describe("RF3: Login com nome inválido e senha válida", () => {
  it("CA3: deve não permitir que os usuários efetuem o login informando um nome de usuário inválido e uma senha válida na tela de login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("not.include", "/inventory.html")
    cy.get(".error-message-container").text: "Epic sadface: Username and password do not match any user in this service"
  })
})
