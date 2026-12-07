describe("HU5: Realiza uma compra online", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/inventory.html")
    cy.get('#add-to-cart-sauce-labs-backpack').click()
    cy.get('#shopping_cart_container').click()
    cy.get('button[aria-label="Continue"]').click()
  })

  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/cart.html")
  })

  it("CA5.3: o sistema deverá permitir que o usuário faça o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
    cy.get('#first-name').type("Silva")
    cy.get('#last-name').type("Silva")
    cy.get('#postal-code').type("01001-000")
    cy.get('button[aria-label="Continue"]').click()
  })

  it("CA5.4: o sistema deverá permitir que o usuário informe o primeiro nome, último nome e CEP na tela “Your Information”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-one.html")
    cy.get('#first-name').type("Silva")
    cy.get('#last-name').type("Silva")
    cy.get('#postal-code').type("01001-000")
    cy.get('button[aria-label="Continue"]').click()
  })

  it("CA5.5: o sistema deverá permitir que o usuário continue para revisar seu pedido na tela “Checkout Overview”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-step-two.html")
  })

  it("CA5.6: o sistema deverá permitir que o usuário finalize a compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-complete.html")
  })

  it("CA5.7: após finalizar a compra, o sistema exibirá a mensagem “Thank you for your order!”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.url().should("include", "/checkout-complete.html")
  })
})
