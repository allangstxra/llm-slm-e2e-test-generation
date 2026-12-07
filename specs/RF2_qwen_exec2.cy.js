// Test case 1: Tela de Login
test('should not allow login with valid credentials', () => {
    cy.visit('/login');

    // Check if the error message exists
    cy.get('[data-test="error-message-container"]').should('be.visible');

    // Check if the error message is "Epic sadface: Username and password do not match any user in this service"
    cy.get('[data-test="error-message-container"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');

    // Check if the error message is displayed
    cy.get('[data-test="error-message-container"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');
});

// Test case 2: Tela de Login
test('should not allow login with invalid credentials', () => {
    cy.visit('/login');

    // Check if the error message exists
    cy.get('[data-test="error-message-container"]').should('be.visible');

    // Check if the error message is "Sorry, this user has been locked out"
    cy.get('[data-test="error-message-container"]').should('contain', 'Sorry, this user has been locked out');

    // Check if the error message is displayed
    cy.get('[data-test="error-message-container"]').should('contain', 'Sorry, this user has been locked out');
});