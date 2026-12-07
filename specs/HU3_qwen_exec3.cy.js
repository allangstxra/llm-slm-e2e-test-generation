// E2E Test Script for Requirement HU3
// ID: 314
// Tela: Login | Elemento: campo de usuário (username)

// Import the necessary libraries
const $ = Cypress.$
let username = "invalid_username";
let password = "invalid_password";
let messageError = "Epic sadface: Username and password do not match any user in this service";

// Navigate to the Login page
$(document).get("#login").click();

// Wait for the page to load
Cypress.wait(5000).then(() => {
  // Wait for the field with the username to appear
  $(document).get("#user-name").should('be.visible');

  // Wait for the field with the password to appear
  $(document).get("#password").should('be.visible');

  // Wait for the message with the error to appear
  $(document).get("#error-message-container").should('have.text', messageError);

  // Ensure the username field is valid
  $(document).get("#user-name").should('have.value', username);

  // Ensure the password field is valid
  $(document).get("#password").should('have.value', password);

  // Ensure the message with the error is visible
  $(document).get("#error-message-container").should('have.text', messageError);
});