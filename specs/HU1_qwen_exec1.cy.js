// 1. Seletor Cypress para campo de usuário (username)
var usernameField = cy.get('[id="user-name"]');
// 2. Seletor Cypress para botão de login
var loginButton = cy.get('[id="login-button"]');
// 3. Verifica se o campo de usuário está disponível
usernameField.should('be.visible');
// 4. Verifica se o botão de login está disponível
loginButton.should('be.visible');
// 5. Cria um campo de usuário
usernameField.should('be.visible').type('valido');
// 6. Cria um botão de login
loginButton.should('be.visible').click();
// 7. Verifica se o botão de login foi clicado
cy.get('[id="login-button"]').should('be.visible').click();
// 8. Verifica se o sistema efetuará o login com sucesso
cy.get('[id="login-button"]').should('be.visible').click();
// 9. Verifica se o usuário foi direcionado para a tela "Products"
cy.get('[id="back-to-products"]').should('be.visible');