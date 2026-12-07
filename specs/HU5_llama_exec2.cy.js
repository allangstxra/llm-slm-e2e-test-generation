// cypress/integration/e2e-compra.spec.js

describe('HU5: Realizar compra online', () => {
  beforeEach(() => {
    // Visita a página de login
    cy.visit('https://www.saucedemo.com/');
  });

  it('CA5.1: Exibir produtos disponíveis após login', () => {
    // Realiza login com credenciais válidas
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Verifica se a URL corresponde à tela 'Products'
    cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');

    // Verifica se o ícone do carrinho de compras está visível
    cy.get('#shopping_cart_container').should('be.visible');
  });

  it('CA5.2 a CA5.7: Realizar compra online com sucesso', () => {
    // Realiza login com credenciais válidas
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // Adiciona um produto ao carrinho
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // Verifica se o ícone do carrinho de compras contém o número de itens
    cy.get('#shopping_cart_container').click();
    cy.get('.shopping_cart_badge').should('contain', '1');

    // Verifica se o produto está na tela "Your Cart"
    cy.get('.cart_list').should('contain', 'Sauce Labs Backpack');

    // Faz o checkout da compra
    cy.get('[data-test="checkout"]').click();

    // Preenche as informações do usuário
    cy.get('[data-test="firstName"]').type('Nome');
    cy.get('[data-test="lastName"]').type('Sobrenome');
    cy.get('[data-test="postalCode"]').type('12345');

    // Continua para revisar o pedido
    cy.get('[data-test="continue"]').click();

    // Verifica se o pedido está sendo exibido corretamente
    cy.get('.summary_info').should('contain', 'Sauce Labs Backpack');

    // Finaliza a compra
    cy.get('[data-test="finish"]').click();

    // Verifica se a mensagem de sucesso é exibida
    cy.get('#Complete-Header').should('contain', 'Thank you for your order!');

    // Verifica se o botão "Back Home" está visível
    cy.get('#back-to-products').should('be.visible');
  });
});