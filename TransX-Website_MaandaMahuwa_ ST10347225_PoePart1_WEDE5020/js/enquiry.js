document.getElementById('enquiryForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the default form submission

    const form = e.target;
    const messageDiv = document.getElementById('enquiryMessage');
    messageDiv.style.color = 'black';
    messageDiv.innerHTML = '';

    // --- 1. Client-Side Validation (Beyond HTML5) ---
    const phone = document.getElementById('phone').value;
    if (!/^\d{10}$/.test(phone)) { // Simple check for exactly 10 digits
        messageDiv.style.color = 'red';
        messageDiv.innerHTML = 'Error: Please enter a valid 10-digit phone number (e.g., 0821234567).';
        return;
    }

    // --- 2. Gather Data and Prepare AJAX ---
    const formData = new FormData(form);
    const enquiryType = formData.get('enquiryType');
    
    // Simulate complex processing based on enquiry type
    let simulatedResponse;
    if (enquiryType === 'service') {
        simulatedResponse = { success: true, message: 'Thank you! Your repair enquiry has been logged. Current **service booking availability is 3-5 days**.' };
    } else if (enquiryType === 'volunteer') {
        simulatedResponse = { success: true, message: 'Fantastic! We are actively recruiting volunteers. A **Volunteer Application Form** will be emailed to you within 24 hours.' };
    } else {
         simulatedResponse = { success: true, message: `Thank you for your ${enquiryType} enquiry. We will respond within 48 hours.` };
    }
    
    // --- 3. AJAX Submission (Simulated for Frontend-only requirement) ---
    // In a real application, replace this with fetch() or XMLHttpRequest to a server endpoint.
    // fetch('/api/submit_enquiry', { method: 'POST', body: formData })
    
    // Simulation:
    setTimeout(() => {
        if (simulatedResponse.success) {
            messageDiv.style.color = 'green';
            // Present the user with a response related to cost, availability, etc.
            messageDiv.innerHTML = '<h3>Enquiry Submitted Successfully!</h3>' + simulatedResponse.message;
            form.reset(); // Clear the form on successful submission
        } else {
            // Error Handling: Display error message
            messageDiv.style.color = 'red';
            messageDiv.innerHTML = 'Submission Failed. Please try again.';
        }
    }, 500); // Simulate network delay
});