describe("HU5: Exibição de produtos e checkout após login", () => {
  it("CA5.1: deve exibir todos os produtos na tela \"Products\" ao realizar o login com sucesso.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.url().should("include", "/inventory.html")
  })
})
