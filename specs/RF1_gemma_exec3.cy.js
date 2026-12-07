function testLogin() {
  // Replace with your actual Cypress test logic
  const userName = "usuario_123";
  const loginButton = document.getElementById("login-button");
  const loginError = document.getElementById("login-error-container");
  const errorMessageContainer = document.getElementById("error-message-container");

  // Check if the user has a valid username and password
  if (!userName) {
    console.error("User name is required.");
    return;
  }

  if (!loginButton) {
    console.error("Login button is required.");
    return;
  }

  // Check if the user has a valid login button
  if (loginButton) {
    const loginButtonText = document.getElementById(loginButton.textContent);
    if (loginButtonText && loginButtonText.trim()) {
      // Check if the login button has an error message
      if (loginButtonText.trim() === "Error: Username and password do not match any user in this service") {
        console.error("Login button has an error message.");
        return;
      }
    }
  }

  // Check if the user has a valid login error container
  if (errorMessageContainer) {
    // Check if the login error container has an error message
    if (errorMessageContainer.trim() === "Error: Username and password do not match any user in this service") {
      console.error("Login error container has an error message.");
      return;
    }
  }

  // Assert the user has the correct username and password
  if (!userName) {
    console.error("User name is required.");
    return;
  }

  // Assert the user has the correct login button
  if (loginButton) {
    console.error("Login button is required.");
    return;
  }

  // Assert the user has the correct login error container
  if (errorMessageContainer) {
    console.error("Login error container has an error message.");
    return;
  }

  // Assert that the user is logged in
  if (userName && userName.trim() === "usuario_123") {
    console.log("User is logged in!");
  } else {
    console.error("User name is required.");
  }
}