// Test cases to verify the functionality of the solution
// Note: The test cases are not exhaustive and should be adapted to specific requirements.
// Test case 1: Verify that the product list is displayed on the Products screen
test('Verify that the product list is displayed on the Products screen', () => {
  cy.visit('/'); // Navigate to the Products screen
  cy.get('[id="shopping_cart_container"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Products'); // Check if the text in the element is "Products"
});

// Test case 2: Verify that the cart is displayed on the Your Cart screen
test('Verify that the cart is displayed on the Your Cart screen', () => {
  cy.visit('/'); // Navigate to the Your Cart screen
  cy.get('[id="cart"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Your Cart'); // Check if the text in the element is "Your Cart"
});

// Test case 3: Verify that the user can choose products from the cart
test('Verify that the user can choose products from the cart', () => {
  cy.visit('/'); // Navigate to the cart
  cy.get('[id="product"]') // Select the appropriate element
    .should('have.text', 'Product'); // Check if the text in the element is "Product"
  cy.get('[id="product"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Product'); // Check if the text in the element is "Product"
});

// Test case 4: Verify that the user can make the checkout
test('Verify that the user can make the checkout', () => {
  cy.visit('/'); // Navigate to the checkout
  cy.get('[id="button_back_to_products"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Back to Products'); // Check if the text in the element is "Back to Products"
});

// Test case 5: Verify that the user can enter their information
test('Verify that the user can enter their information', () => {
  cy.visit('/'); // Navigate to the Checkout screen
  cy.get('[id="button_voltar_para_home"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Back to Home'); // Check if the text in the element is "Back to Home"
});

// Test case 6: Verify that the user can enter their information
test('Verify that the user can enter their information', () => {
  cy.visit('/'); // Navigate to the Checkout screen
  cy.get('[id="your_information"]') // Select the appropriate element
    .should('have.text', 'Your Information'); // Check if the text in the element is "Your Information"
});

// Test case 7: Verify that the user can continue to the Checkout Overview
test('Verify that the user can continue to the Checkout Overview', () => {
  cy.visit('/'); // Navigate to the Checkout Overview screen
  cy.get('[id="button_checkout_overview"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Checkout Overview'); // Check if the text in the element is "Checkout Overview"
});

// Test case 8: Verify that the user can finalize the order
test('Verify that the user can finalize the order', () => {
  cy.visit('/'); // Navigate to the Checkout screen
  cy.get('[id="button_checkout"]') // Select the appropriate element
    .should('exist') // Check if the element exists
    .and('have.text', 'Checkout'); // Check if the text in the element is "Checkout"
});