// E2E Test Script for Login with Error Message
function testLoginWithErrorMessage() {
  try {
    // Check if the user already exists
    if (userExists(username) && userExists(password) && userExists(id)) {
      console.log("User already exists.  Please verify the user's credentials.");
      return false; // Return false to indicate success
    }

    // Check if the user is locked out
    if (userExists(username) && userExists(password) && userExists(id)) {
      console.log("User already exists.  Please verify the user's credentials.");
      return false; // Return false to indicate success
    }

    // Display the error message
    if (errorMessage(username, password) !== "Epic sadface: Username and password do not match any user in this service") {
      console.error("Error:  Username and password do not match any user in this service.");
      return false; // Return false to indicate success
    }

    return true; // Return true to indicate success
  } catch (error) {
    console.error("Error during login: ", error);
    return false; // Return false to indicate success
  }
}

// Example of how to check if a user exists
function userExists(username) {
  return username === 'user-name';
}

// Example of how to check if a user exists
function userExists(username) {
  return username === 'user-name';
}

// Example of how to display the error message
if (testLoginWithErrorMessage()) {
  console.log("Login successful!");
} else {
  console.log("Login failed.");
}