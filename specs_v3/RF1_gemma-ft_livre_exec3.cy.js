describe("REQ1: deve exibir \"Epic sadface: Username and password do não correspo\" na tela de login", () => {
  it("CA1: deve apresentar o erro 'Timed out retrying after 6000ms' ao tentar usar o nome de usuário e senha inválidos.", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get(".error-message-container").should("contain", "Epic sadface: Username and password do não correspo")
  })
})
