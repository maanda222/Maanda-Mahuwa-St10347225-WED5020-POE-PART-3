function validateAndCompileEmail() {
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('fullMessage').value.trim();
    const messageDiv = document.getElementById('contactMessage');
    messageDiv.style.color = 'red';
    messageDiv.innerHTML = '';

    // --- 1. Client-Side Validation ---
    if (!name || !email || !subject || message.length < 20) {
        messageDiv.innerHTML = 'Error: Please fill in all fields correctly. Message must be at least 20 characters.';
        return;
    }
    
    // --- 2. Compilation and Submission (mailto) ---
    const recipientEmail = 'management@bikesrus.org'; // The recipient stated in the code
    
    // Compile the email body text
    const emailBody = `Sender Name: ${name}%0D%0A` + // %0D%0A is a URL encoded newline
                      `Sender Email: ${email}%0D%0A%0D%0A` +
                      `--- Message Content ---%0D%0A` +
                      encodeURIComponent(message);
                      
    // Create the mailto link
    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${emailBody}`;

    // Display success message and open the default email client
    messageDiv.style.color = 'green';
    messageDiv.innerHTML = 'Message validated. Opening your default email client to send.';
    
    // The customer/client should be able to send the email
    window.location.href = mailtoLink;
}

// NOTE: Using type="button" and onclick="validateAndCompileEmail()" 
// instead of type="submit" and form.addEventListener('submit') is necessary 
// to use window.location.href and bypass traditional form submission.