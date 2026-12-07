describe('Checkout', () => {
  it('should display the checkout screen with correct fields and button', async () => {
    await cy.visit('https://www.saucedemo.com');
    cy.get('#user-name').type('usuário (valid username / usuário válido)');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
  });

  it('should display the products screen with all available products', async () => {
    await cy.visit('/inventory.html');
    cy.get('.product-item').each((item) => {
      const productName = item.text().trim();
      expect(productName).to.include('Sauce Labs Backpack');
    });
  });

  it('should allow the checkout button to be clicked', async () => {
    await cy.visit('/checkout-step-one.html');
    cy.get('#add-to-cart-sauce-labs-backpack').click();
    cy.url().should.equal('/cart.html');
  });

  it('should allow the user to enter first name, last name and CEP in the checkout step one form', async () => {
    await cy.visit('/checkout-step-one.html');
    cy.get('#first-name').type('John');
    cy.get('#last-name').type('Doe');
    cy.get('#postal-code').type('12345');
    cy.get('.finish-button').click();
  });

  it('should display a success message after completing the purchase', async () => {
    await cy.visit('/checkout-complete.html');
    cy.get('.complete-header').text().to.include('Thank you for your order!');
    cy.get('.complete-text').text().to.include('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
  });
});
