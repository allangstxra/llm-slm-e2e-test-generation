describe("HU4: Verificação de erro ao realizar login", () => {
  it("CA4: deve visualizar uma mensagem de erro ao realizar o login", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get("#last-name").type("Silva")
    cy.get("#postal-code").type("01001-000")
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
