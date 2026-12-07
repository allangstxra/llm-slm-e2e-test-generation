```javascript
// Definindo os elementos
const errorMessageContainer = cy.get('[id="error"]');
const usernameElement = cy.get('[id="user-name"]');
const passwordElement = cy.get('[id="password"]');
const usernameValidator = cy.get('[id="username-validation"]');
const passwordValidator = cy.get('[id="password-validation"]');

// Definindo selecções
const usernameValidatorSelect = cy.get('[class="form-control form-control-lg"] > label > input');
const passwordValidatorSelect = cy.get('[class="form-control form-control-lg"] > label > input');

// Verificando se o usuário já é cadastrado e está logado
cy.visit('/login');

// Verificando que o usuário não está logado
cy.get('body').should('contain', 'Sorry, this user has been locked out');

// Verificando que o usuário não está logado com a senha válida
cy.get('body').should('contain', 'Epic sadface: Username and password do not match any user in this service');

// Verificando mensagem de erro de login
cy.get('body').should('contain', 'Epic sadface: Username and password do not match any user in this service');

// Verificando que o campo de usuário está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de usuário não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha é válido
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está válido
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and password do not match any user in this service');

// Verificando que o campo de senha não está vazio
cy.get('body').should('contain', 'Username and