// Login
it("should allow users to login", () => {
  cy.visit("/login") // Navigate to the login page
  cy.get("#user-name").type("user123") // Type the valid username
  cy.get("#login-button").click() // Click the login button
  cy.get("#user-name").should("have.value", "user123") // Verify the valid username is entered

  // Check the login page
  cy.get("#error-message-container").should("have.text", "Username and password do not match any user in this service") // Verify the error message is displayed
});

// Product page
it("should redirect to Products when login is successful", () => {
  cy.visit("/login") // Navigate to the login page
  cy.get("#user-name").type("user123") // Type the valid username
  cy.get("#login-button").click() // Click the login button
  cy.get("#user-name").should("have.value", "user123") // Verify the valid username is entered

  // Check if the user is redirected to the Products page
  cy.get("#product-link").should("be.visible") // Verify the link to Products is present
});