describe('Login acceptance test', () => {
  it('should not allow locked-out users to log in', () => {
    cy.visit('/'); // visit the application URL

    cy.get('#user-name').type('usuário'); // type a valid username
    cy.get('#password').type('senha'); // type a valid password
    cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service'); // check if the message contains "Username and password do not match any user in this service"

    cy.url().should('include', '/inventory.html'); // check if the URL includes 'inventory.html'
  });

  it('should allow users with locked-out credentials to log in', () => {
    cy.visit('/'); // visit the application URL

    cy.get('#user-name').type('usuário'); // type a valid username
    cy.get('#password').type('senha'); // type a valid password
    cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service'); // check if the message contains "Username and password do not match any user in this service"

    cy.url().should('include', '/inventory.html'); // check if the URL includes 'inventory.html'
  });
});
