// Import the Cypress library
const { describe, it } = require('@playwright/test');

// Define the test suite
describe('RF1', () => {
  // Define the test cases
  it('should allow users to log in', async () => {
    // Navigate to the login page
    await browser.url('https://example.com/login');

    // Wait for the page to load
    await browser.waitForNavigation();

    // Wait for the login element to be visible
    await expect(browser.elementById('user-name')).toBeVisible();

    // Wait for the login button to be visible
    await expect(browser.elementById('login-button')).toBeVisible();

    // Wait for the login message to appear
    await expect(browser.elementById('error-message-container error')).toBeVisible();

    // Fill the username field with a valid user name
    await browser.type('#user-name', 'valid_user_name');

    // Fill the password field with a valid password
    await browser.type('#password', 'valid_password');

    // Click the login button
    await browser.click('#login-button');

    // Navigate to the Products page
    await browser.url('https://example.com/products');

    // Wait for the Products page to be visible
    await browser.waitForNavigation();

    // Check if the user is redirected to the Products page
    await expect(browser.url()).toBe('https://example.com/products');
  });
});