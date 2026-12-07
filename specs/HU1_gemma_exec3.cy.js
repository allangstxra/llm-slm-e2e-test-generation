function login() {
  try {
    const user = new Cypress.User();
    const username = user.username;
    const password = user.password;

    if (!user.isUserLoggedIn()) {
      console.log("Login not successful.  Please check your username and password.");
      return;
    }

    const loginButton = document.getElementById('login-button');
    if (loginButton) {
      loginButton.click();
    } else {
      console.error("Login button not found.");
    }
  } catch (error) {
    console.error("An error occurred: " + error);
  }
}