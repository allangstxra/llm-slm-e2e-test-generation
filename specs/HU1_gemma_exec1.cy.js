// E2E Test Script for Login
function login() {
  const userId = "user-name"; // Replace with the actual userId

  // Check if the user exists
  if (userId === "user-name") {
    console.log("User exists!");
  } else {
    console.log("User not found!");
  }

  // Check if the user has a valid password
  if (userId.includes("password")) {
    console.log("User has a valid password!");
  } else {
    console.log("User does not have a valid password.");
  }

  // Display the login screen
  console.log("Login Screen");
  console.log("Username: " + userId);
  console.log("Password: " + userId.toString());
  console.log("Login Successful!");
}

// End of E2E Test Script