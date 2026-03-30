# 🌟 ONG Platform - Plataforma de Donaciones

Plataforma profesional y lista para producción para gestionar donaciones de una fundación. Desarrollada con Node.js, Express, MySQL y JavaScript.

## ✨ Características

- ✅ **Autenticación segura** con JWT y bcrypt
- ✅ **Sistema de roles** (usuario y administrador)
- ✅ **Gestión de donaciones** sin pasarelas de pago (transferencia bancaria)
- ✅ **Panel administrativo** privado y protegido
- ✅ **Edición de contenido** en tiempo real
- ✅ **Diseño responsive** y profesional
- ✅ **Base de datos MySQL** con esquema completo
- ✅ **Validación backend y frontend**
- ✅ **Seguridad de nivel producción**

## 🛠️ Tecnologías

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MySQL** - Base de datos
- **JWT** - Autenticación
- **bcryptjs** - Encriptación de contraseñas
- **CORS** - Control de acceso

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos responsive
- **JavaScript Vanilla** - Interactividad
- **Fetch API** - Comunicación con servidor

## 📋 Requisitos Previos

- **Node.js** (v14 o superior)
- **MySQL** (v5.7 o superior)
- **npm** (incluido con Node.js)

## 🚀 Instalación

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/ong-platform.git
cd ong-platform
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Base de Datos

#### Crear Base de Datos:

```bash
mysql -u root -p < database/schema.sql
```

O manualmente:
1. Abre MySQL Workbench
2. Ejecuta los comandos en `database/schema.sql`

### 4. Configurar Variables de Entorno

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita `.env` con tus valores:

```env
# BASE DE DATOS
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña_mysql
DB_NAME=ong_platform
DB_PORT=3306

# JWT
JWT_SECRET=tu_jwt_secret_super_seguro_aqui_cambiar

# ADMIN CREDENTIALS
ADMIN_EMAIL=admin@fundacion.com
ADMIN_PASSWORD=AdminPassword123!

# SERVER
PORT=3000
NODE_ENV=development

# CUENTA BANCARIA
ACCOUNT_NUMBER=166-236123-19
ACCOUNT_HOLDER=Juan Felipe
ACCOUNT_TYPE=Cuenta de AHORROS
```

## 🎯 Uso

### Iniciar Servidor

**Desarrollo (con auto-reload):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará disponible en `http://localhost:3000`

## 👥 Cuentas Predeterminadas

### Usuario Regular
- Acceso: `/login`
- Se crea mediante registro

### Administrador
- Acceso: `/admin-login`
- Email: `admin@fundacion.com`
- Contraseña: `AdminPassword123!`
- ⚠️ **¡Cambia estas credenciales en producción!**

## 📱 Flujo de Donaciones

```
1. Usuario llena formulario de donación
   ↓
2. Donación se registra como "pendiente"
   ↓
3. Sistema muestra datos bancarios
   ↓
4. Usuario realiza transferencia
   ↓
5. Admin verifica donación
   ↓
6. Estado cambia a "verificado"
```

## 🔐 Seguridad

### Contraseñas
- Mínimo 8 caracteres
- Una mayúscula
- Una minúscula
- Un número o carácter especial
- Encriptadas con bcrypt (10 rounds)

### Autenticación
- Tokens JWT con expiración de 24 horas
- Rutas protegidas con middleware
- Variables sensibles en `.env`

### Base de Datos
- Usar HTTPS en producción
- Cambiar credenciales admin
- Backups regulares

## 📊 Estructura de Base de Datos

### Tabla: `users`
```sql
id (PK)
email (UNIQUE)
password (hashed)
nombre
apellido
rol (usuario | admin)
activo
fecha_registro
ultimo_login
```

### Tabla: `donations`
```sql
id (PK)
usuario_id (FK)
nombre
correo
monto
estado (pendiente | verificado | rechazado)
referencia
notas
fecha_donacion
fecha_verificacion
verificado_por (FK)
```

### Tabla: `content`
```sql
id (PK)
seccion (misión | visión | quiénes somos | servicios | resultados)
contenido
actualizado_por (FK)
fecha_actualizacion
```

## 🌐 API Endpoints

### Autenticación
```
POST   /api/auth/register        Registrar usuario
POST   /api/auth/login           Iniciar sesión
POST   /api/auth/admin-login     Login de admin
```

### Público
```
GET    /api/public/info          Obtener info de fundación
```

### Donaciones
```
POST   /api/donations/crear      Crear donación
GET    /api/donations/mis-donaciones  Mis donaciones (autenticado)
```

### Administración
```
GET    /api/admin/donaciones     Listar todas las donaciones
PUT    /api/admin/donaciones/:id/verificar  Verificar donación
GET    /api/admin/contenido      Obtener todo el contenido
PUT    /api/admin/contenido/:seccion  Actualizar sección
```

## 📁 Estructura del Proyecto

```
ong-platform/
├── server/
│   ├── config/
│   │   └── database.js          Configuración MySQL
│   ├── middleware/
│   │   └── auth.js              Autenticación JWT
│   └── routes/
│       ├── auth.js              Login/Registro
│       ├── public.js            Info pública
│       ├── donations.js         Donaciones
│       └── admin.js             Panel admin
├── public/
│   ├── css/
│   │   └── styles.css           Estilos globales
│   ├── js/
│   │   ├── app.js               Utilidades y API
│   │   ├── index.js             Lógica página principal
│   │   ├── login.js             Lógica login
│   │   ├── register.js          Lógica registro
│   │   ├── admin-login.js       Lógica admin login
│   │   └── admin.js             Lógica panel admin
│   ├── index.html               Página principal
│   ├── login.html               Página login
│   ├── registro.html            Página registro
│   ├── admin-login.html         Login admin
│   └── admin.html               Panel admin
├── database/
│   └── schema.sql               Script de base de datos
├── .env.example                 Plantilla de variables
├── .gitignore                   Archivos ignorados
├── package.json                 Dependencias
├── server.js                    Servidor principal
└── README.md                    Este archivo
```

## 🚢 Despliegue a Producción

### 1. Usar Variables de Entorno
```env
NODE_ENV=production
JWT_SECRET=tu_secret_muy_largo_y_seguro
DB_PASSWORD=contraseña_fuerte
ADMIN_PASSWORD=contraseña_fuerte_admin
```

### 2. HTTPS
Usar certificado SSL/TLS (Let's Encrypt es gratuito)

### 3. Base de Datos
- Crear contraseña fuerte para MySQL
- Hacer backups automáticos
- Usar host remoto seguro

### 4. Servidor
Opciones recomendadas:
- **Heroku** - Fácil, con add-ons gratuitos
- **AWS** - Escalado, EC2 + RDS
- **DigitalOcean** - Asequible, App Platform
- **Railway.app** - Simple, moderno

### 5. Monitoreo
- Configurar logs
- Alertas de errores
- Monitoreo de rendimiento

## 🔧 Configuración en Produce (Railway.app)

```bash
# 1. Instalar Railway CLI
npm install -g @railway/cli

# 2. Login
railway login

# 3. Crear proyecto
railway init

# 4. Conectar MySQL
railway add    # Seleccionar MySQL

# 5. Configurar variables
railway variables
# Agregar todas las variables de .env

# 6. Deploy
railway up
```

## 📝 Cambios Recomendados Antes de Producción

1. ✅ Cambiar credenciales admin
2. ✅ Generar JWT secret seguro
3. ✅ Usar contraseña fuerte en MySQL
4. ✅ Habilitar HTTPS
5. ✅ Configurar CORS adecuadamente
6. ✅ Aumentar límite de rate limiting
7. ✅ Configurar backups automáticos
8. ✅ Revisar logs regularmente

## 🐛 Troubleshooting

### Error: Database connection failed
```
Verificar:
- MySQL está ejecutándose
- Credenciales en .env correctas
- Base de datos existe
```

### Error: PORT 3000 already in use
```bash
# Cambiar en .env
PORT=3001

# O liberar el puerto
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### Error de CORS
```
Verificar:
- CORS está habilitado en server.js
- Url del frontend es correcta
```

## 📚 Documentación Adicional

- [Node.js Guide](https://nodejs.org/en/docs/)
- [Express Documentation](https://expressjs.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc7519)

## 📄 Licencia

MIT - Libre para usar en proyectos personales y comerciales

## 👨‍💻 Soporte

Para reportar bugs o sugerir mejoras:
1. Crear un issue en GitHub
2. Describir el problema
3. Incluir pasos para reproducir

## 🎉 Créditos

Desarrollado como solución completa para gestión de donaciones de fundaciones.

---

**¡Gracias por usar ONG Platform! 🌟**

Para más información: info@fundacion.com
