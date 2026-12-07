// Test Case 1: Test for username and password match (valid)
test('Test for username and password match', () => {
    cy.visit('https://example.com/login')
    // Expected behavior: Should not allow login with invalid username and password
    cy.get('id: user-name').should('have.length', 0)
    cy.get('input:username').should('have.value', 'invalid_username')
    cy.get('input:password').should('have.value', 'invalid_password')
    // Assert the error message should be shown
    cy.get('div.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service')
});

// Test Case 2: Test for username and password match (invalid)
test('Test for username and password match (invalid)', () => {
    cy.visit('https://example.com/login')
    // Expected behavior: Should allow login with invalid username and password
    cy.get('id: user-name').should('have.length', 1)
    cy.get('input:username').should('have.value', 'invalid_username')
    cy.get('input:password').should('have.value', 'invalid_password')
    // Assert the error message should not be shown
    cy.get('div.error-message-container').should('not contain', 'Epic sadface: Username and password do not match any user in this service')
});