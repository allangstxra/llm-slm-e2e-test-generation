// Wait for the login page to load
$(document).then(function() {
    // Wait for the username field to be visible
    $('#id_user-name').then(function() {
        // Wait for the username field to contain the user's valid credentials
        $('#user-name').then(function() {
            // Wait for the error message container to contain the message
            $('#error-message-container').then(function() {
                // The user has been blocked
                Cypress.sleep(2); // Add a delay to ensure the message is displayed
                Cypress.log('User is blocked'); // Log the message
                Cypress.log('Message: ' + $('#error-message-container').text()); // Log the error message
            });
        });
    });
});