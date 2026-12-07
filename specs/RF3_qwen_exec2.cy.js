const browser = require('playwright');
const chai = require('chai');
const expect = chai.expect;

// Set up the browser
chai.use(require('chai-browserslist'));

describe('Teste de Login', () => {
  // Login test (Epic sadface: Username and password do not match any user in this service)
  it('should not allow login with invalid credentials', async () => {
    const browser = await browser.newBrowser();
    const driver = await browser.driver;

    // Navigate to login page
    await driver.navigate().to('https://example.com/login');

    // Select the element with the "Epic sadface: Username and password do not match any user in this service" message
    const errorMessageContainer = await driver.$('id: error-message-container');
    expect(errorMessageContainer).to.be.visible;

    // Click the "Epic sadface" button
    await errorMessageContainer.click();

    // Wait for the message to appear
    await driver.waitUntilElementVisible(errorMessageContainer);

    // Ensure the message does not appear after login
    expect(errorMessageContainer).not.to.be.visible;
  });

  // Login test (Epic sadface: Sorry, this user has been locked out)
  it('should not allow login with locked out user', async () => {
    const browser = await browser.newBrowser();
    const driver = await browser.driver;

    // Navigate to login page
    await driver.navigate().to('https://example.com/login');

    // Select the element with the "Sorry, this user has been locked out" message
    const errorMessageContainer = await driver.$('id: error-message-container');
    expect(errorMessageContainer).to.be.visible;

    // Click the "Sorry, this user has been locked out" button
    await errorMessageContainer.click();

    // Wait for the message to appear
    await driver.waitUntilElementVisible(errorMessageContainer);

    // Ensure the message does not appear after login
    expect(errorMessageContainer).not.to.be.visible;
  });

  // Login test (Epic sadface: Username and password do not match any user in this service)
  it('should not allow login with invalid credentials and display "Epic sadface: Username and password do not match any user in this service"', async () => {
    const browser = await browser.newBrowser();
    const driver = await browser.driver;

    // Navigate to login page
    await driver.navigate().to('https://example.com/login');

    // Select the element with the "Epic sadface: Username and password do not match any user in this service" message
    const errorMessageContainer = await driver.$('id: error-message-container');
    expect(errorMessageContainer).to.be.visible;

    // Click the "Epic sadface" button
    await errorMessageContainer.click();

    // Wait for the message to appear
    await driver.waitUntilElementVisible(errorMessageContainer);

    // Ensure the message does not appear after login
    expect(errorMessageContainer).not.to.be.visible;
  });

  // Login test (Epic sadface: Sorry, this user has been locked out)
  it('should not allow login with locked out user and display "Sorry, this user has been locked out"', async () => {
    const browser = await browser.newBrowser();
    const driver = await browser.driver;

    // Navigate to login page
    await driver.navigate().to('https://example.com/login');

    // Select the element with the "Sorry, this user has been locked out" message
    const errorMessageContainer = await driver.$('id: error-message-container');
    expect(errorMessageContainer).to.be.visible;

    // Click the "Sorry, this user has been locked out" button
    await errorMessageContainer.click();

    // Wait for the message to appear
    await driver.waitUntilElementVisible(errorMessageContainer);

    // Ensure the message does not appear after login
    expect(errorMessageContainer).not.to.be.visible;
  });
});