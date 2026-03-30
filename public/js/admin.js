// Check authentication
if (!auth.isAuthenticated()) {
    window.location.href = '/admin-login';
} else {
    const user = auth.getUser();
    if (user?.rol !== 'admin') {
        window.location.href = '/admin-login';
    }
}

// Display admin name
const user = auth.getUser();
document.getElementById('adminName').textContent = `👤 ${user?.email || 'Administrador'}`;

// Global variable for current donation being verified
let currentDonationId = null;

// Load initial data
document.addEventListener('DOMContentLoaded', () => {
    loadDonations();
    loadContent();
});

// Switch tabs
function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Load donations
async function loadDonations() {
    try {
        const data = await api.admin.getDonations();
        
        // Update statistics
        document.getElementById('totalDonations').textContent = 
            data.estadisticas.total_donaciones;
        document.getElementById('totalAmount').textContent = 
            ui.formatCurrency(data.estadisticas.monto_total);
        document.getElementById('verifiedDonations').textContent = 
            data.estadisticas.donaciones_verificadas;
        document.getElementById('pendingDonations').textContent = 
            data.estadisticas.pendientes;

        // Populate table
        const tbody = document.getElementById('donationsBody');
        tbody.innerHTML = '';

        if (data.donaciones.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--gray-600);">No hay donaciones registradas</td></tr>';
            return;
        }

        data.donaciones.forEach(donation => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong>${donation.nombre}</strong></td>
                <td>${donation.correo}</td>
                <td>${ui.formatCurrency(donation.monto)}</td>
                <td>
                    <span class="badge badge-${getStatusBadgeClass(donation.estado)}">
                        ${getStatusLabel(donation.estado)}
                    </span>
                </td>
                <td>${ui.formatDate(donation.fecha_donacion)}</td>
                <td>
                    ${donation.estado === 'pendiente' ? 
                        `<button class="btn btn-primary btn-small" onclick="openVerifyModal(${donation.id})">Verificar</button>` 
                        : 
                        `<span style="color: var(--gray-500);">-</span>`
                    }
                </td>
            `;
            tbody.appendChild(row);
        });

    } catch (error) {
        console.error('Error loading donations:', error);
        document.getElementById('donationsBody').innerHTML = 
            '<tr><td colspan="6" style="text-align: center; color: var(--danger);">Error al cargar donaciones</td></tr>';
    }
}

function getStatusBadgeClass(status) {
    switch(status) {
        case 'verificado': return 'success';
        case 'pendiente': return 'warning';
        case 'rechazado': return 'danger';
        default: return 'info';
    }
}

function getStatusLabel(status) {
    switch(status) {
        case 'verificado': return '✓ Verificado';
        case 'pendiente': return '⏳ Pendiente';
        case 'rechazado': return '✗ Rechazado';
        default: return status;
    }
}

// Open verify modal
function openVerifyModal(donationId) {
    currentDonationId = donationId;
    document.getElementById('verify-estado').value = 'verificado';
    document.getElementById('verify-referencia').value = '';
    document.getElementById('verify-notas').value = '';
    document.getElementById('verifyModal').classList.add('active');
}

// Close modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Handle verify form
document.getElementById('verifyForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const estado = document.getElementById('verify-estado').value;
    const referencia = document.getElementById('verify-referencia').value;
    const notas = document.getElementById('verify-notas').value;

    try {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, true);

        await api.admin.verifyDonation(currentDonationId, estado, referencia, notas);

        ui.showAlert('Donación actualizada correctamente', 'success');
        closeModal('verifyModal');
        loadDonations();

    } catch (error) {
        ui.showError(error);
    } finally {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, false);
    }
});

// Close modal on outside click
document.getElementById('verifyModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'verifyModal') {
        closeModal('verifyModal');
    }
});

// Load content
async function loadContent() {
    try {
        const content = await api.admin.getContent();

        // Display content
        ['mision', 'vision', 'quienes_somos', 'servicios', 'resultados'].forEach(section => {
            const viewEl = document.getElementById(`content-view-${section}`);
            const inputEl = document.getElementById(`input-${section}`);
            
            if (viewEl) {
                if (section === 'servicios' || section === 'resultados') {
                    viewEl.innerHTML = content[section] || '';
                } else {
                    viewEl.textContent = content[section] || '';
                }
            }
            if (inputEl) {
                inputEl.value = content[section] || '';
            }
        });

        // Attach form handlers
        attachContentFormHandlers();

    } catch (error) {
        console.error('Error loading content:', error);
    }
}

function attachContentFormHandlers() {
    const sections = ['mision', 'vision', 'quienes_somos', 'servicios', 'resultados'];
    
    sections.forEach(section => {
        const form = document.getElementById(`form-${section}`);
        if (form) {
            form.addEventListener('submit', async (e) => {
                e.preventDefault();

                const contenido = document.getElementById(`input-${section}`).value;

                if (!contenido.trim()) {
                    ui.showAlert('El contenido no puede estar vacío', 'error');
                    return;
                }

                try {
                    const button = e.target.querySelector('button[type="submit"]');
                    ui.toggleLoader(button, true);

                    await api.admin.updateContent(section, contenido);

                    ui.showAlert('Contenido actualizado correctamente', 'success');
                    toggleEdit(section);
                    loadContent();

                } catch (error) {
                    ui.showError(error);
                } finally {
                    const button = e.target.querySelector('button[type="submit"]');
                    ui.toggleLoader(button, false);
                }
            });
        }
    });
}

function toggleEdit(section) {
    const form = document.getElementById(`form-${section}`);
    const view = document.querySelector(`.content-view-${section}`);
    
    if (form.classList.contains('active')) {
        form.classList.remove('active');
        view.style.display = 'block';
    } else {
        form.classList.add('active');
        view.style.display = 'none';
    }
}

function logout() {
    auth.logout();
}
