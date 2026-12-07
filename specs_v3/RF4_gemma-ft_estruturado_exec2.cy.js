describe("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" na tela de login quando tentar acessar a página sem senha.", () => {
  it("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" na tela de login quando tentar acessar a página sem senha.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("cy.get('#user-name')")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")
  })
})
