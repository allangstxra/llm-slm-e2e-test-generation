describe("HU2: Mensagem de erro ao realizar login", () => {
  it("CA2: deve visualizar uma mensagem de erro ao realizar o login informando o meu usuário válido uma senha inválida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
    cy.get(".error-message-container").text: "Epic sadface: Username and password do not match any user in this service"
  })
})
