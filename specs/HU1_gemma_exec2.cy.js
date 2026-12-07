// HTML Structure (assuming a login form)
<form action="/login" method="post">
  <label for="username">Nome de Usuário:</label>
  <input type="text" id="username" name="username" required>
  <input type="password" id="password" name="password" required>

  <button type="submit">Login</button>
</form>

// JavaScript Code
const username = input.value;
const password = input.value;

// Function to validate user input
function validateUserInput(username, password) {
  if (!username) {
    return "Username cannot be empty";
  }
  if (!password) {
    return "Password must be empty";
  }

  if (username.length < 4 || password.length < 4) {
    return "Username must be at least 4 characters long and password must be at least 4 characters long.";
  }

  return username.length <= 4 && password.length <= 4;
}

// Function to handle login success
function handleLogin() {
  try {
    const username = validateUserInput(username);
    const password = validateUserInput(password);

    if (username && password) {
      console.log("Login successful!");
      return; // Exit the function if login was successful
    } else {
      console.error("Login failed:", username, password);
      return; // Exit the function if login failed
    }
  } catch (error) {
    console.error("Login failed:", error);
    return; // Exit the function if login failed
  }
}

// Function to handle login failure
function handleLoginFailure() {
  try {
    const username = validateUserInput(username);
    const password = validateUserInput(password);

    if (username && password) {
      console.log("Login failed:", username, password);
      return; // Exit the function if login failed
    } else {
      console.error("Login failed:", password);
      return; // Exit the function if login failed
    }
  } catch (error) {
    console.error("Login failed:", error);
    return; // Exit the function if login failed
  }
}

// Main application logic
document.getElementById("login-button").addEventListener("click", handleLogin);

// Example Usage:
//  -  Enter the username
//  -  Enter the password
//  -  Click the "Login" button
//  -  The system will then proceed to the "Products" page.