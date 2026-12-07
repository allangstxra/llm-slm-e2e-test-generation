describe("RF3: Login inválido", () => {
  it("CA3: deve retornar a mensagem de erro de credenciais inválidas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("invalid_user")
    cy.get("#password").type("secret_sauce")
    cy.get('#login-button').click()
    cy.url().should("include", "/inventory.html")
    cy.get('.error-message-container').text: "Epic sadface: Username and password do not match any user in this service"
  })
})
