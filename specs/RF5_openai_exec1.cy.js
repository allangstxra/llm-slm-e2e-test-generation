describe('RF5 - Fluxo completo de compra no SauceDemo', () => {
  beforeEach(() => {
    // Acesse a página inicial
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve permitir que o usuário realize uma compra com sucesso', () => {
    // --- Login ---
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // CA5.1: Confirmação da tela Products
    cy.url().should('include', '/inventory.html');
    cy.contains('.title', 'Products').should('be.visible'); // Verifica o título da página

    // Seleciona dois produtos qualquer (pode ajustar conforme sua estratégia)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Vai para o carrinho
    cy.get('.shopping_cart_link').click();

    // CA5.2: Valida que os produtos selecionados aparecem no carrinho
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length', 2);
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').should('be.visible');

    // CA5.3: Inicia o checkout
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // CA5.4: Preenche dados do usuário
    cy.get('[data-test="firstName"]').type('Joao');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('#continue').click();

    // CA5.5: Revisão do pedido
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.cart_item').should('have.length', 2);

    // CA5.6: Finaliza a compra
    cy.get('[data-test="finish"]').click();

    // CA5.7: Mensagem de sucesso
    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('contain.text', 'Thank you for your order!');
  });
});