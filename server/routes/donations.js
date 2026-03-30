const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { body, validationResult } = require('express-validator');
const { authenticateToken } = require('../middleware/auth');

// Crear donación
router.post('/crear', [
    body('nombre').trim().notEmpty(),
    body('correo').isEmail().normalizeEmail(),
    body('monto').isFloat({ min: 0.01 })
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, correo, monto } = req.body;
    const usuarioId = req.user?.id || null;

    try {
        const connection = await pool.getConnection();

        const [result] = await connection.query(
            'INSERT INTO donations (usuario_id, nombre, correo, monto, estado) VALUES (?, ?, ?, ?, ?)',
            [usuarioId, nombre, correo, monto, 'pendiente']
        );

        connection.release();

        res.status(201).json({
            message: 'Donación registrada',
            donationId: result.insertId,
            monto: monto,
            estado: 'pendiente',
            instrucciones: {
                titulo: 'Para completar tu donación',
                mensaje: 'Realiza una transferencia bancaria a la siguiente cuenta:',
                cuenta: process.env.ACCOUNT_NUMBER,
                titular: process.env.ACCOUNT_HOLDER,
                tipo: process.env.ACCOUNT_TYPE,
                aviso: 'Una vez realizada la transferencia, tu donación será verificada.'
            }
        });
    } catch (err) {
        console.error('Error al crear donación:', err);
        res.status(500).json({ error: 'Error al registrar la donación' });
    }
});

// Obtener donaciones del usuario (solo autenticado)
router.get('/mis-donaciones', authenticateToken, async (req, res) => {
    try {
        const connection = await pool.getConnection();

        const [donations] = await connection.query(
            'SELECT id, monto, estado, fecha_donacion FROM donations WHERE usuario_id = ? ORDER BY fecha_donacion DESC',
            [req.user.id]
        );

        connection.release();

        res.json(donations);
    } catch (err) {
        console.error('Error al obtener donaciones:', err);
        res.status(500).json({ error: 'Error al obtener donaciones' });
    }
});

module.exports = router;
