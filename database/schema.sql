-- Base de datos para ONG Platform
CREATE DATABASE IF NOT EXISTS ong_platform;
USE ong_platform;

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    rol ENUM('usuario', 'admin') DEFAULT 'usuario',
    activo BOOLEAN DEFAULT TRUE,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ultimo_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_rol (rol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Donaciones
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(255) NOT NULL,
    monto DECIMAL(12, 2) NOT NULL,
    estado ENUM('pendiente', 'verificado', 'rechazado') DEFAULT 'pendiente',
    referencia VARCHAR(100),
    notas TEXT,
    fecha_donacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_verificacion TIMESTAMP NULL,
    verificado_por INT,
    FOREIGN KEY (usuario_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (verificado_por) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_usuario (usuario_id),
    INDEX idx_estado (estado),
    INDEX idx_fecha (fecha_donacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Contenido Editable
CREATE TABLE IF NOT EXISTS content (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seccion VARCHAR(100) UNIQUE NOT NULL,
    contenido LONGTEXT NOT NULL,
    actualizado_por INT,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (actualizado_por) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_seccion (seccion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar contenido inicial
INSERT INTO content (seccion, contenido) VALUES
('mision', 'Nuestra misión es trabajar por el bienestar de la comunidad y crear un impacto positivo en la sociedad.'),
('vision', 'Ser una fundación reconocida por su excelencia y compromiso con el desarrollo sostenible.'),
('quienes_somos', 'Somos una organización dedicada a hacer una diferencia en la vida de las personas a través de proyectos innovadores y sostenibles.'),
('servicios', '<ul><li>Programas educativos</li><li>Atención médica</li><li>Apoyo comunitario</li><li>Becas y ayudas</li></ul>'),
('resultados', '<ul><li>50,000+ personas beneficiadas</li><li>100+ proyectos completados</li><li>15 años de trayectoria</li></ul>')
ON DUPLICATE KEY UPDATE contenido=VALUES(contenido);

-- Crear usuario admin (contraseña: AdminPassword123!)
-- NOTA: La contraseña debe ser hasheada en bcrypt
INSERT INTO users (email, password, nombre, apellido, rol) VALUES
('admin@fundacion.com', '$2a$10$L9aw5Z.O8QZyZL5aM5v.HeOQVhCdKT5w5qBfqVkzZF2L.X9s3B2gu', 'Admin', 'Sistema', 'admin')
ON DUPLICATE KEY UPDATE password=VALUES(password);
