describe('End-to-End Test', () => {
  it('Login', () => {
    cy.visit('/'); // Navigate to the application URL
    cy.get('#user-name').type('standard_user'); // Type standard_user in the username field
    cy.get('#password').type('secret_sauce'); // Type secret_sauce in the password field
    cy.get('#login-button').click(); // Click on the login button
  });

  it('Products', () => {
    cy.visit('/inventory.html'); // Navigate to the products page URL
    cy.get('#add-to-cart-sauce-labs-backpack').click(); // Click on add backpack to cart button
  });

  it('Your Cart', () => {
    cy.visit('/cart.html'); // Navigate to your cart page URL
    cy.get('#checkout').click(); // Click on the checkout button
  });

  it('Checkout: Your Information', () => {
    cy.visit('/checkout-step-one.html'); // Navigate to your information page URL
    cy.get('#first-name').type('John'); // Type John in the first name field
    cy.get('#last-name').type('Doe'); // Type Doe in the last name field
    cy.get('#postal-code').type('12345'); // Type 12345 in the postal code field
    cy.get('#continue').click(); // Click on the continue button
  });

  it('Checkout: Overview', () => {
    cy.visit('/checkout-step-two.html'); // Navigate to your information page URL
    cy.get('#finish').click(); // Click on the finish button
  });

  it('Checkout: Complete!', () => {
    cy.visit('/checkout-complete.html'); // Navigate to your information page URL
    cy.get('.complete-header').should('contain', 'Thank you for your order!'); // Check if the header contains "Thank you for your order!"
    cy.get('.complete-text').should('contain', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!');
  });
});
