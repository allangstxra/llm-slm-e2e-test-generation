describe("Fechar a mensagem de erro do login pelo botão X", () => {
  it("deve fechar a mensagem de erro", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
    cy.get(".error-button").should("be.visible")
    cy.get(".error-button").click()
    cy.get(".error-button").should("not.exist")
  })
})
