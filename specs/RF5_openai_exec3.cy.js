describe('RF5: Compra com Sucesso no SauceDemo', () => {
  beforeEach(() => {
    // Acessa a página inicial
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve permitir que o usuário realize uma compra com sucesso', () => {
    // Login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // CA5.1: Confirma que está na tela Products
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');

    // Seleciona dois produtos
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Vai para o carrinho (CA5.2)
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length', 2);

    // Inicia o checkout (CA5.3)
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // Preenche informações do cliente (CA5.4)
    cy.get('[data-test="firstName"]').type('Joao');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');

    // Continua para overview (CA5.5)
    cy.get('#continue').click();
    cy.url().should('include', '/checkout-step-two.html');

    // Finaliza compra (CA5.6)
    cy.get('[data-test="finish"]').click();
    cy.url().should('include', '/checkout-complete.html');

    // CA5.7: Confirma mensagem de sucesso
    cy.get('[data-test="Complete-Header"]').should('contain.text', 'Thank you for your order!');
  });
});