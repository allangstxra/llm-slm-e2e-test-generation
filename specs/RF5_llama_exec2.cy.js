/// <reference types="cypress" />

describe('RF5: Realizar compra com sucesso', () => {
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  });

  it('CA5.1: Exibir produtos disponíveis na tela "Products"', () => {
    cy.url().should('contain', '/inventory.html');
    cy.get('[data-test="inventory-list"]').should('be.visible');
  });

  it('CA5.2: Exibir produtos selecionados na tela "Your Cart"', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.url().should('contain', '/cart.html');
    cy.get('[data-test="cart-list"]').should('be.visible');
    cy.get('[data-test="cart-item"]').should('contain', 'Sauce Labs Backpack');
  });

  it('CA5.3: Permitir checkout da compra', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.url().should('contain', '/checkout-step-one.html');
  });

  it('CA5.4: Permitir informar dados na tela "Your Information"', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.url().should('contain', '/checkout-step-two.html');
  });

  it('CA5.5: Permitir continuar para revisar pedido na tela "Checkout Overview"', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.url().should('contain', '/checkout-step-two.html');
    cy.get('[data-test="checkout-summary"]').should('be.visible');
  });

  it('CA5.6 e CA5.7: Finalizar compra e exibir mensagem de sucesso', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="finish"]').click();
    cy.url().should('contain', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('contain', 'Thank you for your order!');
    cy.get('#back-to-products').should('be.visible');
  });
});