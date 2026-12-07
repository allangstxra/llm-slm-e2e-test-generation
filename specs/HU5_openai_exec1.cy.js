// cypress/e2e/compra_sucesso.cy.js

describe('HU5: Realizar uma compra online com sucesso', () => {
  const usuario = {
    username: 'standard_user',
    password: 'secret_sauce'
  };

  const cliente = {
    firstName: 'Joao',
    lastName: 'Silva',
    postalCode: '12345678'
  };

  beforeEach(() => {
    cy.visit('https://www.saucedemo.com/');
  });

  it('Deve permitir que o usuário realize uma compra com sucesso', () => {
    // RF1: Login com sucesso
    cy.get('[data-test="username"]').type(usuario.username);
    cy.get('[data-test="password"]').type(usuario.password);
    cy.get('[data-test="login-button"]').click();

    // CA5.1: Valida que está na tela Products
    cy.url().should('include', '/inventory.html');
    cy.get('#shopping_cart_container').should('be.visible');

    // Adiciona dois produtos ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    // Acessa o carrinho
    cy.get('#shopping_cart_container').click();

    // CA5.2: Valida que os produtos estão no carrinho
    cy.url().should('include', '/cart.html');
    cy.get('.cart_item').should('have.length.at.least', 2);

    // CA5.3: Inicia o checkout
    cy.get('[data-test="checkout"]').click();

    // CA5.4: Preenche as informações do cliente
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('[data-test="firstName"]').type(cliente.firstName);
    cy.get('[data-test="lastName"]').type(cliente.lastName);
    cy.get('[data-test="postalCode"]').type(cliente.postalCode);
    cy.get('[data-test="continue"]').click();

    // CA5.5: Revisão do pedido
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.summary_info').should('exist'); // ou valida elementos de resumo

    // CA5.6: Finaliza a compra
    cy.get('[data-test="finish"]').click();

    // CA5.7: Mensagem de sucesso
    cy.url().should('include', '/checkout-complete.html');
    cy.contains('[data-test="complete-header"]', 'Thank you for your order!').should('be.visible');

    // Valida botão de voltar para Home está visível
    cy.get('#back-to-products').should('be.visible');
  });
});