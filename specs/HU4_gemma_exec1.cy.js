// E2E Test Script for Login with Error Message
// Assuming you have a 'login' button with a 'message' attribute.
// You need to use the selectors provided in the requirement to find the correct element.

function testLoginWithErrorMessage(loginButton) {
  try {
    const loginButton = document.getElementById(loginButton);

    if (loginButton) {
      const message = loginButton.querySelector("message");
      if (message) {
        message.textContent = "Epic sadface: Sorry, this user has been locked out.";
      } else {
        message = "Epic sadface: Sorry, this user has been locked out.";
      }
      console.log(message);
    } else {
      console.log("Login button not found.");
    }
  } catch (error) {
    console.error("Error during login: " + error);
  }
}

// Example usage:
testLoginWithErrorMessage("Login | Elemento: mensagem de erro usuário bloqueado -> Seletor Cypress: error-message-container error: Epic sadface: Sorry, this user has been locked out.");