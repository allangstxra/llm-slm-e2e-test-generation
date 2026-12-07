describe('RF5: O sistema deverá permitir que o usuário realize uma compra com sucesso', function() {
  it('should display the products list after login', function() {
    cy.visit('/Checkout/Complete')
    cy.get('#Complete-Header').should('have.text', 'Thank you for your order!')
  })

  it('should display your cart after login', function() {
    cy.visit('/Checkout/Complete')
    cy.get('#continue').click() // Click the 'Continue' button
    cy.get('#Your Cart').should('have.text', 'Your Cart')
  })

  it('should display your information after login', function() {
    cy.visit('/Checkout/Complete')
    cy.get('#back-to-products').click() // Click the 'Back to products' button
    cy.get('#Your Information').should('have.text', 'Your Information')
  })

  it('should allow user to checkout', function() {
    cy.visit('/Checkout/Complete')
    cy.get('#continue').click() // Click the 'Continue' button
    cy.get('#Back Home').click() // Click the 'Back to home' button
    cy.get('#Your Information').should('have.text', 'Your Information') // Verify the information has been updated
    cy.get('#continue').click() // Click the 'Continue' button
    cy.get('#back-to-products').click() // Click the 'Back to products' button
    cy.get('#Complete-Header').should('have.text', 'Thank you for your order!') // Verify the message has been displayed
  })