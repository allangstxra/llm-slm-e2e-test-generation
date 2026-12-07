// Seletor Cypress para verificar a mensagem de erro de login
const errorMessageContainer = cy.get('[data-testid="error-message-container"]');

// Seletor Cypress para verificar o campo de usuário (username)
const usernameField = cy.get('[id="user-name"]');

// Verificar se há mensagem de erro de login
cy.get('[data-testid="error-message-container"]').should('be.visible', 'Epic sadface: Username and password do not match any user in this service');

// Verificar se há o campo de usuário (username)
cy.get('[id="user-name"]').should('have.value', 'user12345');

// Verificar se a mensagem de erro de login está correta
cy.get('[data-testid="error-message-container"]').should('contain', 'Epic sadface: Username and password do not match any user in this service');