describe("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" ao tentar logar com a senha 'secret_sauce'.", () => {
  it("CA4: deve exibir \"Epic sadface: Sorry, this user has been locked out\" ao tentar logar com a senha 'secret_sauce'.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("secret_sauce")
    cy.get("#password").type("secret_sauce")
    cy.get(".error-message-container").should("contain", "Epic sadface: Sorry, this user has been locked out.")
  })
})
