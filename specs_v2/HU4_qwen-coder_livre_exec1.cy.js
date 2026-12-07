describe("HU4: Bloqueado", () => {
  it("CA4: deve visualizar uma mensagem de erro ao realizar o login informando o meu usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").text: "Epic sadface: Sorry, this user has been locked out"
  })
})
