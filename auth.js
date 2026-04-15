// Authentication handler
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Simple authentication (in production, this should be server-side)
    const validCredentials = [
        { username: 'admin', password: 'admin123' },
        { username: 'slc', password: 'water2026' },
        { username: 'manager', password: 'manager123' }
    ];

    const isValid = validCredentials.some(cred =>
        cred.username === username && cred.password === password
    );

    if (isValid) {
        // Store authentication status
        if (rememberMe) {
            localStorage.setItem('slc_auth', 'true');
            localStorage.setItem('slc_user', username);
        } else {
            sessionStorage.setItem('slc_auth', 'true');
            sessionStorage.setItem('slc_user', username);
        }

        // Show success message
        showLoginMessage('Login successful! Redirecting...', 'success');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showLoginMessage('Invalid username or password. Please try again.', 'error');
    }
});

// Show login message
function showLoginMessage(message, type) {
    // Remove existing messages
    const existing = document.querySelector('.login-message');
    if (existing) existing.remove();

    const messageDiv = document.createElement('div');
    messageDiv.className = `login-message ${type}`;
    messageDiv.textContent = message;

    const form = document.getElementById('loginForm');
    form.insertBefore(messageDiv, form.firstChild);

    if (type === 'error') {
        setTimeout(() => messageDiv.remove(), 5000);
    }
}

// Check if already logged in
window.addEventListener('DOMContentLoaded', function () {
    const isAuthenticated = localStorage.getItem('slc_auth') || sessionStorage.getItem('slc_auth');
    if (isAuthenticated === 'true') {
        window.location.href = 'dashboard.html';
    }
});
