describe("HU4: Usuario bloqueado", () => {
  it("CA4: deve exibir uma mensagem de erro ao tentar logar com um usuário válido e senha válida", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out")

    // Check that the typed test data match the REQUIREMENT
    expect(cy.get('#user-name').value).to.equal('standard_user')
    expect(cy.get('#password').value).to.equal('secret_sauce')

    // Check that every step needed to reach the expected screen is present
    cy.url().should("include", "/checkout-step-one.html")
  })
})
