describe("RF5: Compra com sucesso", () => {
  it("CA5.1: deve exibir todos os produtos disponíveis para que o usuário selecione aqueles que ele deseja comprar", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/inventory.html")
  })

  it("CA5.2: deve exibir todos os produtos selecionados pelo cliente na tela de produtos", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/cart.html")
  })

  it("CA5.3: deve fazer o checkout da compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/checkout.html")

    cy.get("#first-name").type("Silva")
    cy.get("#last-name").type("Lima")
    cy.get("#postal-code").type("01001-000")
    cy.get("#continue").click()

    cy.get(".error-message-container").should("not.exist")
  })

  it("CA5.4: O sistema deverá permitir que o usuário informe o primeiro nome, último nome e CEP na tela “Your Information”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/checkout-step-one.html")

    cy.get("#first-name").type("Silva")
    cy.get("#last-name").type("Lima")
    cy.get("#postal-code").type("01001-000")
    cy.get("#continue").click()

    cy.get(".error-message-container").should("not.exist")
  })

  it("CA5.5: O sistema deverá permitir que o usuário continue para revisar seu pedido na tela “Checkout Overview”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/checkout-step-two.html")

    cy.get(".error-message-container").should("not.exist")
  })

  it("CA5.6: O sistema deverá permitir que o usuário finalize a compra", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/checkout-step-two.html")

    cy.get(".error-message-container").should("not.exist")
  })

  it("CA5.7: Após finalizar a compra, o sistema exibirá a mensagem “Thank you for your order!”", () => {
    cy.visit("https://www.saucedemo.com")
    cy.get("#user-name").type("standard_user")
    cy.get("#password").type("secret_sauce")
    cy.get("#login-button").click()
    cy.get("#add-to-cart-sauce-labs-backpack").click()
    cy.get("#shopping_cart_container").click()
    cy.url().should("include", "/checkout-complete.html")

    cy.get(".complete-header").text().should("contain", "Thank you for your order!")
    cy.get(".complete-text").text().should("contain", "Your order has been dispatched, and will arrive just as fast as the pony can get there!")
    cy.get("#back-to-products").click()
  })
})
