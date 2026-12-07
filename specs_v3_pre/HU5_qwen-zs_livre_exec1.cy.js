describe('End-to-end tests', () => {
  it('Login', () => {
    cy.visit('/'); // Navigate to the application URL
    cy.get('#user-name').type('standard_user'); // Type standard user username
    cy.get('#password').type('secret_sauce'); // Type secret sauce password
    cy.get('#login-button').click(); // Click login button
    cy.url().should('include', '/inventory.html'); // Check if the URL includes 'inventory.html'
  });

  it('Products', () => {
    cy.visit('/inventory.html'); // Navigate to the products page URL
    cy.get('#add-to-cart-sauce-labs-backpack').click(); // Click add backpack button
    cy.url().should('include', '/cart.html'); // Check if the URL includes 'cart.html'
  });

  it('Your Cart', () => {
    cy.visit('/cart.html'); // Navigate to your cart page URL
    cy.get('#checkout-button').click(); // Click checkout button
    cy.url().should('include', '/checkout-step-one.html'); // Check if the URL includes 'checkout-step-one.html'
  });

  it('Checkout: Your Information', () => {
    cy.visit('/checkout-step-one.html'); // Navigate to your information page URL
    cy.get('#first-name').type('John'); // Type John first name
    cy.get('#last-name').type('Doe'); // Type Doe last name
    cy.get('#postal-code').type('12345'); // Type 12345 postal code
    cy.get('#continue').click(); // Click continue button
    cy.url().should('include', '/checkout-step-two.html'); // Check if the URL includes 'checkout-step-two.html'
  });

  it('Checkout: Overview', () => {
    cy.visit('/checkout-step-two.html'); // Navigate to your information page URL
    cy.get('#finish').click(); // Click finish button
    cy.url().should('include', '/checkout-complete.html'); // Check if the URL includes 'checkout-complete.html'
  });

  it('Checkout: Complete!', () => {
    cy.visit('/checkout-complete.html'); // Navigate to your information page URL
    cy.get('.complete-header').should('contain', 'Thank you for your order!'); // Check if the header contains 'Thank you for your order!'
    cy.get('.complete-text').should('contain', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!');
  });
});
