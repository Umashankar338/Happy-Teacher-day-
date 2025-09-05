// Post Appreciation Message
function postMessage() {
    const message = document.getElementById('appreciation-message').value;
    if (message.trim() !== '') {
        const messagesDisplay = document.getElementById('messages-display');
        const newMessage = document.createElement('p');
        newMessage.textContent = message;
        messagesDisplay.appendChild(newMessage);
        document.getElementById('appreciation-message').value = ''; // Clear the textarea after posting
    }
}

// Validate the form to check if the greeting is valid
function validateForm() {
    const userGreeting = document.getElementById('user-greeting').value.trim();
    if (userGreeting.length < 2) {
        alert('Greeting must be at least 2 characters long.');
        return false;
    }
    
    // Show success message after form submission
    setTimeout(function() {
        document.getElementById('success-message').style.display = 'block';
        document.getElementById('user-greeting').value = ''; // Clear the input field
    }, 1000); // Delay added to simulate form processing
    
    return true; // Allow form submission
}

