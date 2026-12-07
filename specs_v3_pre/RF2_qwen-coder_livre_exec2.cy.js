describe("RF2: Login sem nome de usuário válido", () => {
  it("CA2: deve exibir erro para não informar um nome de usuário válido", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("wrong_password")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").should("be.visible")
  })
})
