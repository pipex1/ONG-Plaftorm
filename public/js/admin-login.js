// Handle admin login
document.getElementById('adminLoginForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('admin-email').value;
    const password = document.getElementById('admin-password').value;

    // Clear errors
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';

    if (!email || !password) {
        if (!email) document.getElementById('emailError').textContent = 'Requerido';
        if (!password) document.getElementById('passwordError').textContent = 'Requerida';
        return;
    }

    try {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, true);

        const response = await api.auth.adminLogin(email, password);

        // Save admin token
        auth.setToken(response.token, response.user);

        // Redirect to admin panel
        window.location.href = '/admin';

    } catch (error) {
        ui.showAlert('Credenciales inválidas', 'error');
    } finally {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, false);
    }
});

// If already logged in as admin, redirect
if (auth.isAuthenticated()) {
    const user = auth.getUser();
    if (user?.rol === 'admin') {
        window.location.href = '/admin';
    }
}
