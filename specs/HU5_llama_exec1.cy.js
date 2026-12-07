/// <reference types="cypress" />

describe('HU5: Realizar compra online', () => {
  beforeEach(() => {
    // Acessa a página de login
    cy.visit('https://www.saucedemo.com/');
    // Realiza login com credenciais válidas
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  });

  it('CA5.1: Exibir produtos disponíveis na tela "Products"', () => {
    // Verifica se a URL corresponde à tela de produtos
    cy.url().should('contain', '/inventory.html');
    // Verifica se o ícone do carrinho de compras está visível
    cy.get('#shopping_cart_container').should('be.visible');
  });

  it('CA5.2: Exibir produtos selecionados na tela "Your Cart"', () => {
    // Adiciona um produto ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // Acessa o carrinho de compras
    cy.get('#shopping_cart_container').click();
    // Verifica se o produto adicionado está no carrinho
    cy.get('[data-test="inventory-item-name"]').should('contain', 'Sauce Labs Backpack');
  });

  it('CA5.3 a CA5.7: Realizar checkout e finalizar compra', () => {
    // Adiciona um produto ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    // Acessa o carrinho de compras
    cy.get('#shopping_cart_container').click();
    // Inicia o checkout
    cy.get('[data-test="checkout"]').click();
    // Preenche informações do usuário
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345-678');
    // Continua para revisar o pedido
    cy.get('[data-test="continue"]').click();
    // Finaliza a compra
    cy.get('[data-test="finish"]').click();
    // Verifica se a compra foi realizada com sucesso
    cy.get('[data-test="complete-header"]').should('contain', 'Thank you for your order!');
    // Verifica se o botão "Back Home" está visível
    cy.get('#back-to-products').should('be.visible');
  });
});