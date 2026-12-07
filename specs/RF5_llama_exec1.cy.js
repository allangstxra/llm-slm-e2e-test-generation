// cypress/integration/compra.spec.js

describe('Realizar compra com sucesso', () => {
  beforeEach(() => {
    // Acessar a página de login
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve realizar compra com sucesso', () => {
    // Realizar login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Verificar se a URL corresponde à tela 'Products'
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // Verificar se um elemento característico da tela 'Products' está visível
    cy.get('.title').should('contain', 'Products');

    // Selecionar produtos
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Ir para o carrinho
    cy.get('.shopping_cart_link').click();

    // Verificar se os produtos selecionados estão no carrinho
    cy.get('.cart_list').should('contain', 'Sauce Labs Backpack');
    cy.get('.cart_list').should('contain', 'Sauce Labs Bike Light');

    // Fazer checkout
    cy.get('[data-test="checkout"]').click();

    // Preencher informações do usuário
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345-678');
    cy.get('#continue').click(); // Utilizando o id mapeado "continue"

    // Verificar se o pedido está sendo revisado
    cy.get('.title').should('contain', 'Checkout: Overview');

    // Finalizar a compra
    cy.get('[data-test="finish"]').click();

    // Verificar se a compra foi realizada com sucesso
    cy.get('#Complete-Header').should('contain', 'Thank you for your order!'); // Utilizando o id mapeado "Complete-Header"
    cy.get('#back-to-products').should('be.visible'); // Utilizando o id mapeado "back-to-products"
  });
});