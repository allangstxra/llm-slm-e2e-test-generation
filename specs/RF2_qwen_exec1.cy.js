const wait = require('wait-for-cy');
const { error } = require('@cypress/sample-data'); // Replace with actual data sources or mock data

describe('Test Case - RF2', () => {
    beforeEach(async () => {
        // Navigate to the login page
        await cy.visit('/');
    });

    describe('Test Case - RF2', () => {
        it('Verify that the user is not allowed to enter a valid username and password combination', async () => {
            // Enter a valid username and password
            await cy.get('#user-name').type('user123');
            await cy.get('#password').type('password123');
            
            // Verify that the username and password combination is incorrect
            await wait.until(error, 'Epic sadface: Username and password do not match any user in this service');
        });

        it('Verify the E2E message', async () => {
            // Enter a valid username and password
            await cy.get('#user-name').type('user123');
            await cy.get('#password').type('password123');
            
            // Ensure that the username and password combination is incorrect and display the message
            await wait.until(error, 'Epic sadface: Username and password do not match any user in this service');
        });
    });
});