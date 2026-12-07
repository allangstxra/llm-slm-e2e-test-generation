describe("HU3: Login inválido deve mostrar erro ao tentar acessar a tela de login", () => {
  it("CA3: deve exibir \"Epic sadface: Username and password do not match any user in this service\" na tela de login após tentar usar a senha correta.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do not match any user in this service")
  })
})
