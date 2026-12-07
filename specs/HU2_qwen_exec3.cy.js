describe('E2E: Login', () => {
  it('Login - Mensagem de erro usuário bloqueado', () => {
    // Navigate to the login page
    cy.visit('/login')

    // Verify that the login functionality works as expected
    cy.get(error-message-container).should('be.visible')

    // Check if the login page displays the message "Sorry, this user has been locked out"
    cy.get(error-message-container).should('contain.text', 'Sorry, this user has been locked out')
  })
  
  it('Login - Mensagem de erro credenciais incorretas', () => {
    // Navigate to the login page
    cy.visit('/login')

    // Verify that the login functionality works as expected
    cy.get(error-message-container).should('be.visible')

    // Check if the login page displays the message "Epic sadface: Username and password do not match any user in this service"
    cy.get(error-message-container).should('contain.text', 'Epic sadface: Username and password do not match any user in this service')
  })
});