document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('form-login');
    const registerForm = document.getElementById('form-register');
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const authMessage = document.getElementById('auth-message');
    const logoutBtn = document.getElementById('logout-btn');

    // Toggle forms
    if (showRegister && showLogin) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-form').classList.add('hidden');
            document.getElementById('register-form').classList.remove('hidden');
            authMessage.classList.add('hidden');
        });

        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('register-form').classList.add('hidden');
            document.getElementById('login-form').classList.remove('hidden');
            authMessage.classList.add('hidden');
        });
    }

    // Handle Login
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;

            try {
                const res = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const data = await res.json();
                if (res.ok) {
                    window.location.href = '/home';
                } else {
                    showMessage(data.message);
                }
            } catch (err) {
                showMessage('An error occurred during login.');
            }
        });
    }

    // Handle Register
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const username = document.getElementById('register-username').value;
            const password = document.getElementById('register-password').value;

            try {
                const res = await fetch('/api/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });
                const data = await res.json();
                if (res.ok) {
                    showMessage('Registration successful! Please login.', true);
                    document.getElementById('show-login').click();
                } else {
                    showMessage(data.message);
                }
            } catch (err) {
                showMessage('An error occurred during registration.');
            }
        });
    }

    // Handle Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await fetch('/api/logout', { method: 'POST' });
                window.location.href = '/';
            } catch (err) {
                console.error('Logout failed', err);
            }
        });
    }

    // Load Profile Data
    const profileUsername = document.getElementById('profile-username');
    if (profileUsername) {
        fetch('/api/me')
            .then(res => res.json())
            .then(data => {
                if (data.user) {
                    profileUsername.textContent = data.user.username;
                }
            })
            .catch(err => console.error('Failed to load profile', err));
    }

    function showMessage(msg, isSuccess = false) {
        if (!authMessage) return;
        authMessage.textContent = msg;
        authMessage.classList.remove('hidden', 'text-red-500', 'text-green-500');
        authMessage.classList.add(isSuccess ? 'text-green-500' : 'text-red-500');
    }
});