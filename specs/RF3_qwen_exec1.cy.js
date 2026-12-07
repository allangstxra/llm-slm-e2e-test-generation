cy.get('input[id="user-name"]').type('invalid_username');
cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service');