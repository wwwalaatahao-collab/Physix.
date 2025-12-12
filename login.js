// Login Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Clear previous errors
        clearErrors();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        // Validation
        if (!validateEmail(email)) {
            showFieldError('emailError', 'Please enter a valid email address');
            return;
        }

        if (password.length < 8) {
            showFieldError('passwordError', 'Password must be at least 8 characters');
            return;
        }

        try {
            const response = await loginUser(email, password);

            // Store token and user data
            setToken(response.token);
            setUser(response.user);

            // Show success message
            alert('Login successful! Redirecting...');

            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        } catch (error) {
            showFieldError('generalError', error.message);
        }
    });
});

// Validate email format
function validateEmail(email) {
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    return emailRegex.test(email);
}

// Show field-specific error
function showFieldError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
}
