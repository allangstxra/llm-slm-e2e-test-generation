describe('HU5 - Compra online no SauceDemo', () => {
  const username = 'standard_user'
  const password = 'secret_sauce'
  const firstName = 'Maria'
  const lastName = 'Silva'
  const zipCode = '12345'

  it('Deve permitir que um usuário realize uma compra com sucesso', () => {
    // Login
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type(username)
    cy.get('[data-test="password"]').type(password)
    cy.get('[data-test="login-button"]').click()
    
    // CA5.1: Validar tela Products
    cy.url().should('include', '/inventory.html')
    cy.get('#shopping_cart_container').should('be.visible')
    
    // Adicionar produtos ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

    // Ir para o carrinho
    cy.get('#shopping_cart_container').click()

    // CA5.2: Validar tela Your Cart
    cy.url().should('include', '/cart.html')
    cy.contains('Sauce Labs Backpack').should('be.visible')
    cy.contains('Sauce Labs Bike Light').should('be.visible')

    // CA5.3: Iniciar checkout
    cy.get('[data-test="checkout"]').click()

    // CA5.4: Informar dados na tela Your Information
    cy.url().should('include', '/checkout-step-one.html')
    cy.get('[data-test="firstName"]').type(firstName)
    cy.get('[data-test="lastName"]').type(lastName)
    cy.get('[data-test="postalCode"]').type(zipCode)
    cy.get('[data-test="continue"]').click()

    // CA5.5: Revisar pedido na tela Checkout Overview
    cy.url().should('include', '/checkout-step-two.html')
    cy.contains('Sauce Labs Backpack').should('be.visible')
    cy.contains('Sauce Labs Bike Light').should('be.visible')
    cy.get('[data-test="finish"]').click()

    // CA5.6 e CA5.7: Finalizar compra e validar mensagem de sucesso
    cy.url().should('include', '/checkout-complete.html')
    cy.contains('Thank you for your order!').should('be.visible') // Complete-Header

    // Validar botão de voltar para home está visível
    cy.get('#back-to-products').should('be.visible')
  })
})