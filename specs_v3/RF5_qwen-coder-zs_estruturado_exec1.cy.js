describe("Login and Products End-to-End Tests", () => {
  it("1. Type username / usuário (valid username / usuário válido): standard_user", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
  })
  it("2. Click password field / campo de senha: cy.get('#password')", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#login-button").click()
  })
  it("3. Select add backpack to cart button / botão adicionar mochila ao carrinho: cy.get('#add-to-cart-sauce-labs-backpack')", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#shopping_cart_container").click()
  })
})
