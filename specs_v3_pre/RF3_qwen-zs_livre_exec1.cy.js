describe('Login', () => {
  it('should allow invalid username and valid password to login', async () => {
    await cy.visit('/login');
    await cy.get('#user-name').type('invalid_user');
    await cy.get('.error-message-container').text('Epic sadface: Username and password do not match any user in this service');
  });

  it('should allow valid username and password to login', async () => {
    await cy.visit('/login');
    await cy.get('#user-name').type('usuário');
    await cy.get('.error-message-container').text('Epic sadface: Username and password do not match any user in this service');
  });

  it('should allow invalid username and password to login', async () => {
    await cy.visit('/login');
    await cy.get('#user-name').type('invalid_user');
    await expect(cy.url()).to.contain('https://www.saucedemo.com/inventory.html');
  });

  it('should allow valid username and password to login', async () => {
    await cy.visit('/login');
    await cy.get('#user-name').type('usuário');
    await expect(cy.url()).to.contain('https://www.saucedemo.com/inventory.html');
  });
});
