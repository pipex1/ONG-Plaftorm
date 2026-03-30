const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');

// Validación de contraseña
const validatePassword = (password) => {
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumberOrSpecial = /[0-9!@#$%^&*]/.test(password);

    return (
        password.length >= minLength &&
        hasUppercase &&
        hasLowercase &&
        hasNumberOrSpecial
    );
};

// REGISTRO
router.post('/register', [
    body('email').isEmail().normalizeEmail(),
    body('nombre').trim().notEmpty(),
    body('apellido').trim().notEmpty(),
    body('password').custom(validatePassword)
        .withMessage('La contraseña debe tener mínimo 8 caracteres, mayúscula, minúscula y número o carácter especial')
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, nombre, apellido, password } = req.body;

    try {
        const connection = await pool.getConnection();

        // Verificar si el usuario ya existe
        const [existingUser] = await connection.query(
            'SELECT id FROM users WHERE email = ?',
            [email]
        );

        if (existingUser.length > 0) {
            connection.release();
            return res.status(400).json({ error: 'El correo ya está registrado' });
        }

        // Hashear contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insertar nuevo usuario
        const [result] = await connection.query(
            'INSERT INTO users (email, password, nombre, apellido, rol) VALUES (?, ?, ?, ?, ?)',
            [email, hashedPassword, nombre, apellido, 'usuario']
        );

        connection.release();

        // Crear JWT
        const token = jwt.sign(
            { id: result.insertId, email, rol: 'usuario' },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(201).json({
            message: 'Registro exitoso',
            token,
            user: {
                id: result.insertId,
                email,
                nombre,
                apellido,
                rol: 'usuario'
            }
        });
    } catch (err) {
        console.error('Error en registro:', err);
        res.status(500).json({ error: 'Error en el registro' });
    }
});

// LOGIN
router.post('/login', [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
        const connection = await pool.getConnection();

        const [users] = await connection.query(
            'SELECT id, email, password, nombre, apellido, rol FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            connection.release();
            return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
        }

        const user = users[0];

        // Verificar contraseña
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            connection.release();
            return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
        }

        // Actualizar último login
        await connection.query(
            'UPDATE users SET ultimo_login = CURRENT_TIMESTAMP WHERE id = ?',
            [user.id]
        );

        connection.release();

        // Crear JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, rol: user.rol },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Inicio de sesión exitoso',
            token,
            user: {
                id: user.id,
                email: user.email,
                nombre: user.nombre,
                apellido: user.apellido,
                rol: user.rol
            }
        });
    } catch (err) {
        console.error('Error en login:', err);
        res.status(500).json({ error: 'Error en el inicio de sesión' });
    }
});

// ADMIN LOGIN (ruta privada)
router.post('/admin-login', [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Verificar contra credenciales en .env
    if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Credenciales de administrador inválidas' });
    }

    try {
        const connection = await pool.getConnection();

        // Buscar usuario admin en la BD
        const [users] = await connection.query(
            'SELECT id, email, rol FROM users WHERE email = ? AND rol = ?',
            [email, 'admin']
        );

        if (users.length === 0) {
            connection.release();
            return res.status(401).json({ error: 'Usuario admin no encontrado en la base de datos' });
        }

        const user = users[0];

        // Actualizar último login
        await connection.query(
            'UPDATE users SET ultimo_login = CURRENT_TIMESTAMP WHERE id = ?',
            [user.id]
        );

        connection.release();

        // Crear JWT
        const token = jwt.sign(
            { id: user.id, email: user.email, rol: user.rol },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Acceso de administrador exitoso',
            token,
            user: {
                id: user.id,
                email: user.email,
                rol: user.rol
            }
        });
    } catch (err) {
        console.error('Error en admin login:', err);
        res.status(500).json({ error: 'Error en el acceso de administrador' });
    }
});

module.exports = router;
