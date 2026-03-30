// API Configuration
const API_URL = window.location.origin + '/api';

// Utilities
const api = {
    async request(endpoint, method = 'GET', body = null) {
        const options = {
            method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const token = localStorage.getItem('token');
        if (token) {
            options.headers['Authorization'] = `Bearer ${token}`;
        }

        if (body) {
            options.body = JSON.stringify(body);
        }

        try {
            const response = await fetch(`${API_URL}${endpoint}`, options);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Error en la solicitud');
            }

            return data;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    },

    auth: {
        register: (email, nombre, apellido, password) =>
            api.request('/auth/register', 'POST', { email, nombre, apellido, password }),
        login: (email, password) =>
            api.request('/auth/login', 'POST', { email, password }),
        adminLogin: (email, password) =>
            api.request('/auth/admin-login', 'POST', { email, password })
    },

    public: {
        getInfo: () => api.request('/public/info')
    },

    donations: {
        create: (nombre, correo, monto) =>
            api.request('/donations/crear', 'POST', { nombre, correo, monto }),
        getMy: () => api.request('/donations/mis-donaciones')
    },

    admin: {
        getDonations: () => api.request('/admin/donaciones'),
        verifyDonation: (id, estado, referencia, notas) =>
            api.request(`/admin/donaciones/${id}/verificar`, 'PUT', { estado, referencia, notas }),
        getContent: () => api.request('/admin/contenido'),
        updateContent: (seccion, contenido) =>
            api.request(`/admin/contenido/${seccion}`, 'PUT', { contenido })
    }
};

// Auth Management
const auth = {
    setToken(token, user) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
    },

    getToken() {
        return localStorage.getItem('token');
    },

    getUser() {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    isAuthenticated() {
        return !!this.getToken();
    },

    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    }
};

// UI Helpers
const ui = {
    showAlert(message, type = 'success') {
        const alertClass = `alert alert-${type}`;
        const alertHtml = `
            <div class="${alertClass}" role="alert">
                ${message}
                <button onclick="this.parentElement.style.display='none'" style="float:right; background:none; border:none; cursor:pointer; font-size:1.2rem;">×</button>
            </div>
        `;
        
        const container = document.querySelector('.container') || document.body;
        const alertDiv = document.createElement('div');
        alertDiv.innerHTML = alertHtml;
        container.insertBefore(alertDiv.firstElementChild, container.firstChild);

        setTimeout(() => {
            const alert = container.querySelector('.alert');
            if (alert) alert.remove();
        }, 5000);
    },

    showError(error) {
        const message = error.message || 'Ocurrió un error. Por favor intenta de nuevo.';
        this.showAlert(message, 'error');
    },

    toggleLoader(element, show = true) {
        if (show) {
            element.classList.add('loading');
            element.disabled = true;
        } else {
            element.classList.remove('loading');
            element.disabled = false;
        }
    },

    formatCurrency(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP'
        }).format(amount);
    },

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('es-CO', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
};

// Validation
const validators = {
    email(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    password(password) {
        return (
            password.length >= 8 &&
            /[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9!@#$%^&*]/.test(password)
        );
    },

    positiveNumber(num) {
        return num > 0;
    }
};
