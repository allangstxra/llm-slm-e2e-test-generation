describe('Login acceptance test', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should display the username field error message when invalid credentials are provided', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password');
    cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service');
  });

  it('should display the locked user error message when invalid credentials are provided', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('wrong_password');
    cy.get('.error-message-container').should('contain', 'Epic sadface: Sorry, this user has been locked out.');
  });
});
