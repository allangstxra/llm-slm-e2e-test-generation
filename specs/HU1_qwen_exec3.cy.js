// 1. Criação de um elemento do tipo username
cy.get('#user-name').type('joseph@example.com');

// 2. Criação de um elemento do tipo login-button
cy.get('#login-button').click();

// 3. Criação de um elemento do tipo Back Home
cy.get('#back-to-products').click();