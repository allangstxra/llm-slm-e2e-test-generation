// E2E Test Script for Login

// 1.  Verify User Input
const userInput = document.getElementById('user-input');
if (userInput) {
  userInput.focus(); // Focus on the input field
  const username = userInput.value;
  if (username === 'meu_usuario') {
    console.log("Username is valid");
  } else {
    console.error("Username is invalid");
  }
} else {
  console.log("User input not found.");
}

// 2.  Verify Login Attempt
const login = document.getElementById('login');
if (login) {
  login.focus();
  const username = login.value;
  if (username === 'meu_usuario') {
    console.log("Login successful!");
  } else {
    console.error("Login failed");
  }
} else {
  console.log("Login failed");
}

// 3.  Verify User Response
const userResponse = document.getElementById('user-response');
if (userResponse) {
  userResponse.focus(); // Focus on the response field
  const username = userResponse.value;
  if (username === 'meu_usuario') {
    console.log("User response is valid");
  } else {
    console.error("User response is invalid");
  }
} else {
  console.log("User response not found.");
}

// 4.  Verify Login Success
const loginSuccess = document.getElementById('login-success');
if (loginSuccess) {
  loginSuccess.focus(); // Focus on the success field
  const username = loginSuccess.value;
  if (username === 'meu_usuario') {
    console.log("Login success!");
  } else {
    console.error("Login failed");
  }
} else {
  console.log("Login failed");
}

// 5.  Verify User Response
const userResponse = document.getElementById('user-response-success');
if (userResponse) {
  userResponse.focus(); // Focus on the response field
  const username = userResponse.value;
  if (username === 'meu_usuario') {
    console.log("User response is valid");
  } else {
    console.error("User response is invalid");
  }
} else {
  console.log("User response not found.");
}

// 6.  Verify Login Failure
const loginFailure = document.getElementById('login-failure');
if (loginFailure) {
  loginFailure.focus(); // Focus on the failure field
  const username = loginFailure.value;
  if (username === 'meu_usuario') {
    console.log("Login failure!");
  } else {
    console.error("Login failed");
  }
} else {
  console.log("Login failure");
}

// 7.  Verify User Response
const userResponse = document.getElementById('user-response-failure');
if (userResponse) {
  userResponse.focus(); // Focus on the response field
  const username = userResponse.value;
  if (username === 'meu_usuario') {
    console.log("User response is valid");
  } else {
    console.error("User response is invalid");
  }
} else {
  console.log("User response not found.");
}