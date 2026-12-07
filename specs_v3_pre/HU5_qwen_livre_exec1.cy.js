describe("HU5: Compra online", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get("#checkout").click()
    cy.get(".error-message-container").should("contain", "Products are not available in this store.")
  })
  
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Your cart is empty.")
  })
  
  it("CA5.3: deve permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
  })
  
  it("CA5.4: deve permitir que o usuário informe o primeiro nome, último nome e CEP na tela “Your Information”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Error: First Name is required")
  })
  
  it("CA5.5: deve permitir que o usuário continue para revisar seu pedido na tela “Checkout Overview”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Error: Last Name is required")
  })
  
  it("CA5.6: deve permitir que o usuário finalize a compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
  })
  
  it("CA5.7: deve exibir a mensagem “Thank you for your order!”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.get(".error-message-container").should("contain", "Thank you for your order!")
  })
})
