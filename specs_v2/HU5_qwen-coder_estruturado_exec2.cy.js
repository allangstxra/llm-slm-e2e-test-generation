describe("HU5: Realização de uma compra online", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").should("be.visible")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
