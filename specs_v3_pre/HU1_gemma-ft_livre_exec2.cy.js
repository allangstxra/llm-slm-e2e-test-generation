describe("HU1: Login com senha válida", () => {
  it("CA1: deve exibir \"Epic sadface: Login com senha válida\" na tela de login ao tentar acessar os produtos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get(".login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Login com senha válida")
  })
})
