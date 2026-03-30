const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { body, validationResult } = require('express-validator');
const { authenticateToken, authorizeAdmin } = require('../middleware/auth');

// Obtener todas las donaciones (ADMIN)
router.get('/donaciones', authenticateToken, authorizeAdmin, async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [donations] = await connection.query(
            'SELECT id, nombre, correo, monto, estado, fecha_donacion, referencia FROM donations ORDER BY fecha_donacion DESC'
        );

        // Calcular totales
        const [totals] = await connection.query(
            'SELECT COUNT(*) as total_donaciones, SUM(monto) as monto_total FROM donations'
        );

        const [verificadas] = await connection.query(
            'SELECT COUNT(*) as verificadas, SUM(monto) as monto_verificado FROM donations WHERE estado = "verificado"'
        );

        connection.release();

        res.json({
            donaciones: donations,
            estadisticas: {
                total_donaciones: totals[0].total_donaciones,
                monto_total: totals[0].monto_total || 0,
                donaciones_verificadas: verificadas[0].verificadas,
                monto_verificado: verificadas[0].monto_verificado || 0,
                pendientes: totals[0].total_donaciones - verificadas[0].verificadas
            }
        });
    } catch (err) {
        console.error('Error al obtener donaciones:', err);
        res.status(500).json({ error: 'Error al obtener donaciones' });
    }
});

// Verificar donación (ADMIN)
router.put('/donaciones/:id/verificar', authenticateToken, authorizeAdmin, [
    body('estado').isIn(['verificado', 'rechazado']),
    body('referencia').optional().trim(),
    body('notas').optional().trim()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { estado, referencia, notas } = req.body;

    try {
        const connection = await pool.getConnection();

        const [result] = await connection.query(
            'UPDATE donations SET estado = ?, referencia = ?, notas = ?, fecha_verificacion = CURRENT_TIMESTAMP, verificado_por = ? WHERE id = ?',
            [estado, referencia || null, notas || null, req.user.id, id]
        );

        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Donación no encontrada' });
        }

        res.json({ message: 'Donación actualizada', id, estado });
    } catch (err) {
        console.error('Error al verificar donación:', err);
        res.status(500).json({ error: 'Error al actualizar donación' });
    }
});

// Obtener/Editar contenido (ADMIN)
router.get('/contenido', authenticateToken, authorizeAdmin, async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [rows] = await connection.query(
            'SELECT seccion, contenido FROM content'
        );

        connection.release();

        const contenido = {};
        rows.forEach(row => {
            contenido[row.seccion] = row.contenido;
        });

        res.json(contenido);
    } catch (err) {
        console.error('Error al obtener contenido:', err);
        res.status(500).json({ error: 'Error al obtener contenido' });
    }
});

router.put('/contenido/:seccion', authenticateToken, authorizeAdmin, [
    body('contenido').notEmpty()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { seccion } = req.params;
    const { contenido } = req.body;

    try {
        const connection = await pool.getConnection();

        const [result] = await connection.query(
            'UPDATE content SET contenido = ?, actualizado_por = ? WHERE seccion = ?',
            [contenido, req.user.id, seccion]
        );

        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Sección no encontrada' });
        }

        res.json({ message: 'Contenido actualizado', seccion });
    } catch (err) {
        console.error('Error al actualizar contenido:', err);
        res.status(500).json({ error: 'Error al actualizar contenido' });
    }
});

module.exports = router;
