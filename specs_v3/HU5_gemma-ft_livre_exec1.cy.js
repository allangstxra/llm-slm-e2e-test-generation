describe("CA5.1: deve exibir os produtos listados no catálogo ao tentar logar com sucesso.", () => {
  it("CA5.1: deve exibir os produtos listados no catálogo ao tentar logar com sucesso:", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/inventory.html")
    cy.get(".complete-text").should("contain", "Thank you for your order!")
  })
})
