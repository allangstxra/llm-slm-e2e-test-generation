describe("RF5: Compra com sucesso", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-button").click()
    cy.get(".products-container").should("contain", "Sauce Labs Backpack")
  })
  
  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-button").click()
    cy.get(".products-container").should("contain", "Sauce Labs Backpack")
  })
  
  it("CA5.3: deve permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-button").click()
  })
  
  it("CA5.4: O sistema deverá permitir que o usuário informe o primeiro nome, último nome e CEP na tela “Your Information”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-info-container").should("contain", "First Name: standard_user")
    cy.get(".checkout-info-container").should("contain", "Last Name: standard_user")
    cy.get(".checkout-info-container").should("contain", "Postal Code: 01001-000")
  })
  
  it("CA5.5: O sistema deverá permitir que o usuário continue para revisar seu pedido na tela “Checkout Overview”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-info-container").should("contain", "Continue")
  })
  
  it("CA5.6: O sistema deverá permitir que o usuário finalize a compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-info-container").should("contain", "Finish")
  })
  
  it("CA5.7: Após finalizar a compra, o sistema exibirá a mensagem “Thank you for your order!”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get(".checkout-info-container").should("contain", "Thank you for your order!")
  })
})
