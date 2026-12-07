describe('RF5: Fluxo de compra com sucesso no SauceDemo', () => {
  beforeEach(() => {
    // Acessa a página de login
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve permitir que o usuário realize uma compra com sucesso', () => {
    // ===== CA5.1: Login e validação da tela de produtos =====
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Valida URL da tela de produtos e que existe lista de produtos
    cy.url().should('include', '/inventory.html');
    cy.get('.inventory_list').should('be.visible');

    // ===== Seleciona dois produtos =====
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // ===== CA5.2: Acessa o carrinho e valida os produtos selecionados =====
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length', 2);
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').should('be.visible');

    // ===== CA5.3: Inicia o checkout =====
    cy.get('[data-test="checkout"]').click();
    cy.url().should('include', '/checkout-step-one.html');

    // ===== CA5.4: Preenche informações do cliente =====
    cy.get('[data-test="firstName"]').type('João');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('12345');

    // ===== CA5.5: Continua para overview =====
    cy.get('#continue').click();
    cy.url().should('include', '/checkout-step-two.html');
    cy.contains('.summary_info', 'Payment Information').should('be.visible');

    // ===== CA5.6: Finaliza a compra =====
    cy.get('[data-test="finish"]').click();

    // ===== CA5.7: Valida mensagem de sucesso =====
    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="Complete-Header"]').should('contain.text', 'Thank you for your order!');

    // (Opcional) Voltar para home
    cy.get('#back-to-products').should('be.visible').click();
    cy.url().should('include', '/inventory.html');
  });
});