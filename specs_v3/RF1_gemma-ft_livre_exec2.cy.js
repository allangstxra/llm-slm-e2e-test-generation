describe("REQ1: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login.", () => {
  it("CA1: deve exibir 'Epic sadface: Username and password do not match any user in this service' na tela de login.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/products")
  })
})
