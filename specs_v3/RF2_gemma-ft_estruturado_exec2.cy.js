describe("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login quando o usuário tentar acessar a página", () => {
  it("CA2: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login quando o usuário tentar acessar a página", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
