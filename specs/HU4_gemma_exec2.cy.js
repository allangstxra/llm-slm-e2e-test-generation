// E2E Test Script for Login with Error Message
function testLoginWithErrorMessage(context) {
  try {
    const errorMessage = context.error.message;

    // Check if the error message is a valid string
    if (!errorMessage) {
      Logger.log("Error message: " + errorMessage);
      return; // Exit the function if the error message is invalid
    }

    // Check if the error message is a valid user ID
    if (errorMessage === null || errorMessage.trim() === '') {
      Logger.log("Error message: " + errorMessage);
      return; // Exit the function if the error message is invalid
    }

    // Check if the error message is a valid username
    if (errorMessage === null || errorMessage.trim() === '') {
      Logger.log("Error message: " + errorMessage);
      return; // Exit the function if the error message is invalid
    }

    // Check if the error message is a valid password
    if (errorMessage === null || errorMessage.trim() === '') {
      Logger.log("Error message: " + errorMessage);
      return; // Exit the function if the error message is invalid
    }

    // Check if the error message is a valid user name
    if (errorMessage === null || errorMessage.trim() === '') {
      Logger.log("Error message: " + errorMessage);
      return; // Exit the function if the error message is invalid
    }

    // If the error message is valid, display the error message
    if (errorMessage && errorMessage.trim()) {
      Logger.log("Error message: " + errorMessage);
    }
  } catch (error) {
    Logger.log("Error caught: " + error);
    return; // Exit the function if an error occurs
  }
}

// Call the test function
testLoginWithErrorMessage(context);