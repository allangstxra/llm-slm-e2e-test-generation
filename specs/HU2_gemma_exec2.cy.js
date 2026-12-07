// E2E test script for Login page
function testLogin(url) {
  try {
    // Check if the URL is a valid string
    if (!url) {
      return "Error: Invalid URL.";
    }

    // Get the username and password from the URL
    const username = url.substring("username");
    const password = url.substring("password");

    // Check if the username and password are valid
    if (!username || !password) {
      return "Error: Invalid username or password.";
    }

    // Check if the username is already in use
    if (username.length > 0) {
      return "Error: Username already exists.";
    }

    // Check if the password is already in use
    if (password.length > 0) {
      return "Error: Password already in use.";
    }

    // Return the message
    return "Login successful!";
  } catch (error) {
    return "Error: An error occurred during login.";
  }
}

// Example usage:
const url = "https://example.com/login?username=john&password=password";
const result = testLogin(url);
console.log(result);