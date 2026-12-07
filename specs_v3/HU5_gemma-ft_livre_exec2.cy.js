describe("HU5: Login e checkout", () => {
  it("CA5.1: deve exibir todos os produtos selecionados pelo usuário na tela \"Products\" após logar com sucesso.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#first-name").type("Carla")
    cy.get("#last-name").type("Dias")
    cy.get("#postal-code").type("30120-040")
    cy.get("#continue").click()
    cy.url().should("include", "/inventory.html")
  })
})
