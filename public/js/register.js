// Handle register form
document.getElementById('registerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const apellido = document.getElementById('apellido').value.trim();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Clear previous errors
    document.getElementById('nombreError').textContent = '';
    document.getElementById('apellidoError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    document.getElementById('confirmPasswordError').textContent = '';

    // Validate
    if (!nombre) {
        document.getElementById('nombreError').textContent = 'El nombre es requerido';
        return;
    }

    if (!apellido) {
        document.getElementById('apellidoError').textContent = 'El apellido es requerido';
        return;
    }

    if (!validators.email(email)) {
        document.getElementById('emailError').textContent = 'Ingresa un correo válido';
        return;
    }

    if (!validators.password(password)) {
        document.getElementById('passwordError').textContent = 
            'La contraseña no cumple los requisitos';
        return;
    }

    if (password !== confirmPassword) {
        document.getElementById('confirmPasswordError').textContent = 
            'Las contraseñas no coinciden';
        return;
    }

    try {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, true);

        const response = await api.auth.register(email, nombre, apellido, password);

        // Save auth token and user info
        auth.setToken(response.token, response.user);

        ui.showAlert('¡Registro exitoso! Bienvenido a Fundación Esperanza', 'success');

        // Redirect to home after 1.5 seconds
        setTimeout(() => {
            window.location.href = '/';
        }, 1500);

    } catch (error) {
        if (error.message.includes('registrado')) {
            document.getElementById('emailError').textContent = 
                'Este correo ya está registrado. Intenta con otro';
        } else {
            ui.showError(error);
        }
    } finally {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, false);
    }
});

// If already logged in, redirect to home
if (auth.isAuthenticated()) {
    window.location.href = '/';
}
