document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Simple check (replace with real authentication logic)
    if (username === 'user' && password === 'pass') {
        localStorage.setItem('authenticated', 'true');
        window.location.href = 'menu.html';
    } else {
        document.getElementById('error-message').textContent = 'Invalid username or password';
    }
});