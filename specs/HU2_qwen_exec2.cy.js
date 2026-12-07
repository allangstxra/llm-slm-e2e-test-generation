// Seletor Cypress para o elemento de mensagem de erro de login
const errorMessageContainer = Cypress.$('.error-message-container');
// Seletor Cypress para o elemento de id de usuario nome
const usernameInput = Cypress.$('#user-name');
// Seletor Cypress para o elemento de campo de usuário (username)
const userInput = Cypress.$('#user-name');
// Seletor Cypress para o elemento de campo de senha
const passwordInput = Cypress.$('#password');
// Seletor Cypress para o campo de senha
const passwordInput = Cypress.$('#password');

// Executar o método de visualização de mensagem de erro
errorMessageContainer.textContent = 'Epic sadface: Username and password do not match any user in this service';