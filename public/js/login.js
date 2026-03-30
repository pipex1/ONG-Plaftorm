// Handle login form
document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Clear previous errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';

    // Validate
    if (!validators.email(email)) {
        document.getElementById('emailError').textContent = 'Ingresa un correo válido';
        return;
    }

    if (!password) {
        document.getElementById('passwordError').textContent = 'Ingresa tu contraseña';
        return;
    }

    try {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, true);

        const response = await api.auth.login(email, password);

        // Save auth token and user info
        auth.setToken(response.token, response.user);

        // Redirect to home
        window.location.href = '/';

    } catch (error) {
        ui.showAlert(error.message || 'Error en el inicio de sesión', 'error');
    } finally {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, false);
    }
});

// If already logged in, redirect to home
if (auth.isAuthenticated()) {
    window.location.href = '/';
}
