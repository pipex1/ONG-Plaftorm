const express = require('express');
const router = express.Router();
const pool = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

// Obtener información pública de la fundación
router.get('/info', async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            'SELECT seccion, contenido FROM content'
        );
        connection.release();

        const info = {};
        rows.forEach(row => {
            info[row.seccion] = row.contenido;
        });

        res.json(info);
    } catch (err) {
        console.error('Error al obtener información:', err);
        res.status(500).json({ error: 'Error al obtener información de la fundación' });
    }
});

module.exports = router;
