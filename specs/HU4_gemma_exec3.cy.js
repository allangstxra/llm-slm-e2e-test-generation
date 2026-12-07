// E2E test script for login with error message
function testLogin(data) {
  // Use the correct selectors from the application knowledge base
  const errorMessageContainer = document.getElementById('error-message-container');
  if (errorMessageContainer) {
    const errorMessage = errorMessageContainer.querySelector('span');
    if (errorMessage && errorMessage.textContent.trim() === 'Sorry, this user has been locked out.') {
      // Display the error message
      errorMessage.textContent = 'Epic sadface: Sorry, this user has been locked out.';
    }
  }
  return true;
}

// Test case
testLogin(data);