// Cypress setup
cy.visit('http://example.com/login'); // Replace with actual login page URL

// Navigate to the login page
cy.get('@user-name').type('user-name'); // Replace with actual username field ID
cy.get('@login-button').click(); // Replace with actual login button ID

// Verify the login process
cy.get('@user-name').should('be.visible');
cy.get('@login-button').should('be.visible');
cy.get('@login-button').should('not.be.clickable');

// Navigate to the checkout page
cy.get('@checkout-button').click(); // Replace with actual checkout button ID

// Verify the login process
cy.get('@user-name').should('be.visible');
cy.get('@login-button').should('be.visible');
cy.get('@login-button').should('not.be.clickable');

// Navigate to the products page
cy.get('@back-to-products').click(); // Replace with actual back-to-products button ID

// Verify the login process
cy.get('@user-name').should('be.visible');
cy.get('@login-button').should('be.visible');
cy.get('@login-button').should('not.be.clickable');

// Logout the user
cy.get('@logout-button').click(); // Replace with actual logout button ID

// Verify the logout process
cy.get('@user-name').should('be.visible');
cy.get('@login-button').should('be.visible');
cy.get('@login-button').should('not.be.clickable');

// Close the browser window
cy.get('@logout-button').click().then(() => cy.get('@close-button')).click(); // Replace with actual close button ID