function testLogin() {
  try {
    // Extract the username and password from the RAG context
    const username = "usuario_de_login";
    const password = "senha_de_login";

    // Check if the username and password are valid
    if (!username || !password) {
      return "Erro: Username e password não são válidos.";
    }

    // Simulate a login attempt
    const response = Cypress.get(
      'Tela: Login',
      'Elemento: mensagem de erro credenciais incorretas -> Seletor Cypress: error-message-container error: Epic sadface: Username and password do not match any user in this service'
    );

    if (response) {
      console.log("Login bem-sucedido!");
    } else {
      console.log("Login falhou.");
    }
  } catch (error) {
    console.error("Erro ao processar o login:", error);
  }
}