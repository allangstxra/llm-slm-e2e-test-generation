// Import the necessary Cypress module
import $ from 'cheerjs';

// Navigate to the login page
cy.visit('http://your-login-page-url');

// Find the error message associated with the username field
cy.get('.error-message-container').should('be.visible');

// Verify the error message contains the text "Epic sadface: Sorry, this user has been locked out"
cy.get('.error-message-container').should('contain', 'Epic sadface: Sorry, this user has been locked out');

// Find the username field on the page
cy.get('input[id="user-name"]').should('be.visible');

// Verify the value of the username field is "user"
cy.get('input[id="user-name"]').should('contain', 'user');