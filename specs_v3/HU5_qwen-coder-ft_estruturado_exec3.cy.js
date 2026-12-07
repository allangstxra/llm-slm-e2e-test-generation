describe("HU5: Exibição dos produtos e checkout com dados corretos", () => {
  it("CA5.1: deve listar todos os produtos disponíveis na tela de produtos ao logar com os dados corretos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
    cy.url().should("include", "/inventory.html")
    cy.get(".complete-header").should("contain", "Thank you for your order!")
    cy.get("#checkout").click()
  })
})
