describe("HU2: Verificação de erro ao realizar login", () => {
  it("CA2: deve visualizar uma mensagem de erro ao realizar o login informando o meu usuário válido uma senha inválida para que eu saiba que as credenciais informadas estão incorretas", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get('#login-button').click()
    cy.url().should("include", "/inventory.html")
    cy.get("#add-to-cart-sauce-labs-bike-light").click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
