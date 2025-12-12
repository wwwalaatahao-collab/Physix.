// Register Page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Clear previous errors
        clearErrors();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();
        const confirmPassword = document.getElementById('confirmPassword').value.trim();
        const role = document.getElementById('role').value;

        // Validation
        let hasError = false;

        if (name.length < 3) {
            showFieldError('nameError', 'Name must be at least 3 characters');
            hasError = true;
        }

        if (!validateEmail(email)) {
            showFieldError('emailError', 'Please enter a valid email address');
            hasError = true;
        }

        if (password.length < 6) {
            showFieldError('passwordError', 'Password must be at least 6 characters');
            hasError = true;
        }

        if (password !== confirmPassword) {
            showFieldError('confirmPasswordError', 'Passwords do not match');
            hasError = true;
        }

        if (hasError) {
            return;
        }

        try {
            const response = await registerUser(name, email, password, confirmPassword, role);

            // Store token and user data
            setToken(response.token);
            setUser(response.user);

            // Show success message
            alert('Registration successful! Redirecting to dashboard...');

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
