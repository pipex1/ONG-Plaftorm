// Load foundation information
async function loadFoundationInfo() {
    try {
        const info = await api.public.getInfo();
        
        document.getElementById('content-mision').textContent = info.mision;
        document.getElementById('content-vision').textContent = info.vision;
        document.getElementById('content-quienes_somos').textContent = info.quienes_somos;
        document.getElementById('content-servicios').innerHTML = info.servicios;
        document.getElementById('content-resultados').innerHTML = info.resultados;
    } catch (error) {
        console.error('Error loading foundation info:', error);
    }
}

// Handle donation form
document.getElementById('donationForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('donate-name').value;
    const correo = document.getElementById('donate-email').value;
    const monto = parseFloat(document.getElementById('donate-amount').value);

    // Validations
    if (!validators.email(correo)) {
        ui.showError(new Error('Por favor ingresa un correo válido'));
        return;
    }

    if (!validators.positiveNumber(monto)) {
        ui.showError(new Error('El monto debe ser mayor a 0'));
        return;
    }

    try {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, true);

        const response = await api.donations.create(nombre, correo, monto);

        // Show modal with bank details
        showDonationModal(response);

        // Reset form
        document.getElementById('donationForm').reset();
    } catch (error) {
        ui.showError(error);
    } finally {
        const button = e.target.querySelector('button[type="submit"]');
        ui.toggleLoader(button, false);
    }
});

function showDonationModal(response) {
    const modal = document.getElementById('donationModal');
    const message = document.getElementById('modalMessage');

    const html = `
        <p style="text-align: center; margin-bottom: 1.5rem;">Tu donación de <strong>${ui.formatCurrency(response.monto)}</strong> ha sido registrada.</p>
        
        <div style="background-color: var(--gray-50); padding: 1.5rem; border-radius: 8px; margin-bottom: 1.5rem;">
            <p style="margin-bottom: 1rem;"><strong>Para completar tu donación, realiza una transferencia bancaria:</strong></p>
            
            <div style="background: white; padding: 1rem; border-radius: 6px; margin-bottom: 1rem;">
                <p><strong>Tipo de Cuenta:</strong> ${response.instrucciones.tipo}</p>
                <p><strong>Número de Cuenta:</strong> <code style="background: var(--gray-100); padding: 0.5rem; border-radius: 4px;">${response.instrucciones.cuenta}</code></p>
                <p><strong>Titular:</strong> ${response.instrucciones.titular}</p>
            </div>

            <p style="color: var(--gray-600); font-size: 0.875rem;">
                <strong>Nota:</strong> ${response.instrucciones.aviso}
            </p>
        </div>

        <div style="background-color: #fef3c7; border: 1px solid var(--warning); padding: 1rem; border-radius: 6px; margin-bottom: 1.5rem;">
            <p style="margin: 0; font-size: 0.875rem;">
                ⚠️ Por tu seguridad, no incluyas información personal en la transferencia. Si tienes dudas, contacta a info@fundacion.com
            </p>
        </div>
    `;

    message.innerHTML = html;
    modal.classList.add('active');

    // Close modal on outside click
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    };
}

// Initialize
document.addEventListener('DOMContentLoaded', loadFoundationInfo);
