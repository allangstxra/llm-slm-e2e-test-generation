// cypress/e2e/realizar_compra.cy.js

describe('HU5 - Realizar Compra Online no SauceDemo', () => {
  beforeEach(() => {
    // Acessa a página inicial
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve permitir que um usuário realize uma compra com sucesso', () => {
    // RF1: Login bem-sucedido
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // CA5.1: Valida que está na tela Products
    cy.url().should('include', '/inventory.html');
    cy.get('#shopping_cart_container').should('be.visible');

    // Seleciona dois produtos para compra
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Vai para o carrinho
    cy.get('#shopping_cart_container').click();

    // CA5.2: Valida que os produtos selecionados aparecem no carrinho
    cy.url().should('include', '/cart.html');
    cy.get('[data-test="cart-item"]').should('have.length.at.least', 2);

    // CA5.3: Inicia o checkout
    cy.get('[data-test="checkout"]').click();

    // CA5.4: Preenche os dados obrigatórios na tela "Your Information"
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('[data-test="firstName"]').type('Joao');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();

    // CA5.5: Valida que está na tela "Checkout Overview"
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.summary_info').should('be.visible');

    // CA5.6: Finaliza a compra
    cy.get('[data-test="finish"]').click();

    // CA5.7: Valida mensagem de sucesso "Thank you for your order!"
    cy.url().should('include', '/checkout-complete.html');
    cy.contains('.complete-header', 'Thank you for your order!').should('be.visible');

    // Valida visibilidade do botão "Back Home"
    cy.get('#back-to-products').should('be.visible');
  });
});