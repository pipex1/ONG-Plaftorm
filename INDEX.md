# 🌟 ONG Platform - Documentación Completa

**Plataforma profesional para gestión de donaciones de fundaciones**

---

## 📚 Indice de Documentación

### 🚀 Para Empezar Inmediatamente
- **[INSTALACION.md](INSTALACION.md)** ← **COMIENZA AQUÍ** (5 minutos)
- **[QUICKSTART.md](QUICKSTART.md)** - Guía rápida

### 🔧 Desarrollo
- **[README.md](README.md)** - Documentación técnica completa
- **[GIT_GITHUB.md](GIT_GITHUB.md)** - Control de versiones y GitHub

### 🚢 Producción y Despliegue
- **[SECURITY.md](SECURITY.md)** - ⚠️ Debe leer antes de producción
- **[DEPLOY.md](DEPLOY.md)** - Cómo subir a internet (Railway, Heroku, etc.)

---

## ⚡ Inicio Rápido (Copiar y Pegar)

```bash
# 1. Instalar dependencias
npm install

# 2. Crear base de datos
mysql -u root -p < database/schema.sql

# 3. Iniciar servidor (en desarrollo)
npm run dev

# 4. Abrir navegador
# http://localhost:3000
```

**Eso es todo.** Tu plataforma está lista.

---

## ✨ Características

### Para Usuarios
- ✅ Registro e inicio de sesión seguro
- ✅ Realizar donaciones sin procesamiento de pago
- ✅ Ver información de la fundación
- ✅ Historial de donaciones

### Para Administradores
- ✅ Ver todas las donaciones
- ✅ Verificar estado de donaciones
- ✅ Editar contenido del sitio
- ✅ Estadísticas en tiempo real

### Técnicas
- ✅ Autenticación JWT
- ✅ Contraseñas encriptadas con bcrypt
- ✅ Base de datos MySQL
- ✅ API REST
- ✅ Frontend responsivo
- ✅ Diseño profesional

---

## 🎯 Flujos Principales

### Flujo de Usuario
```
Visita sitio → Ve información → Registra cuenta → Realiza donación
              → Recibe instrucciones bancarias → Donación pendiente
```

### Flujo de Donación
```
Usuario llena formulario
    ↓
Sistema guarda como "pendiente"
    ↓
Muestra detalles bancarios
    ↓
Usuario realiza transferencia
    ↓
Admin verifica en panel
    ↓
Donación marcada como "verificada"
```

### Flujo Admin
```
Login en /admin-login
    ↓
Ver estadísticas
    ↓
Verificar donaciones
    ↓
Editar contenido (misión, visión, etc.)
```

---

## 📁 Estructura del Proyecto

```
ONG-Platform/
│
├── 📂 server/                  # Backend Node.js
│   ├── config/
│   │   └── database.js        # Conexión MySQL
│   ├── middleware/
│   │   └── auth.js            # Autenticación JWT
│   └── routes/
│       ├── auth.js            # Login/Registro
│       ├── public.js          # Info pública
│       ├── donations.js       # Donaciones
│       └── admin.js           # Panel admin
│
├── 📂 public/                  # Frontend HTML/CSS/JS
│   ├── css/
│   │   └── styles.css         # Estilos globales
│   ├── js/
│   │   ├── app.js             # Utilidades y API
│   │   ├── index.js           # Página principal
│   │   ├── login.js           # Login
│   │   ├── register.js        # Registro
│   │   ├── admin-login.js     # Admin login
│   │   └── admin.js           # Panel admin
│   ├── index.html             # Página principal
│   ├── login.html             # Page login
│   ├── registro.html          # Página registro
│   ├── admin-login.html       # Admin login
│   ├── admin.html             # Panel admin
│   └── docs.html              # Documentación
│
├── 📂 database/
│   └── schema.sql             # Estructura de BD
│
├── 📄 INSTALACION.md          # 👈 COMIENZA AQUÍ
├── 📄 QUICKSTART.md           # Comandos rápidos
├── 📄 README.md               # Documentación técnica
├── 📄 SECURITY.md             # Seguridad y producción
├── 📄 DEPLOY.md               # Despliegue a internet
├── 📄 GIT_GITHUB.md           # Git y GitHub
├── 📄 package.json            # Dependencias Node.js
├── 📄 .env                    # Variables de configuración
├── 📄 .env.example            # Plantilla de .env
├── 📄 .gitignore              # Archivos ignorados por Git
├── 📄 server.js               # Archivo principal del servidor
└── 📄 README.md               # Documentación
```

---

## 🔑 URLs Principales

| Página | URL | Descripción |
|--------|-----|-------------|
| **Principal** | http://localhost:3000 | Página de inicio |
| **Registro** | http://localhost:3000/registro | Crear cuenta |
| **Login** | http://localhost:3000/login | Iniciar sesión |
| **Admin** | http://localhost:3000/admin-login | Acceso administrativo |
| **API** | http://localhost:3000/api/... | Endpoints |

---

## 👥 Credenciales de Prueba

### Usuario Regular
- **Email:** Cualquiera (crear en registro)
- **Contraseña:** Debe cumplir:
  - Mínimo 8 caracteres
  - Una mayúscula
  - Una minúscula
  - Un número o carácter especial

### Administrador
- **Email:** `admin@fundacion.com`
- **Contraseña:** `AdminPassword123!`
- **⚠️ Cambiar en producción**

---

## 🛠️ Tecnologías Usadas

| Capa | Tecnología | Descripción |
|------|-----------|-------------|
| **Backend** | Node.js | Runtime JavaScript |
| | Express | Framework web |
| | MySQL | Base de datos |
| | JWT | Autenticación |
| | bcrypt | Encriptación |
| **Frontend** | HTML5 | Estructura |
| | CSS3 | Estilos |
| | JavaScript | Interactividad |
| **Otros** | Git | Control de versiones |
| | npm | Gestor de paquetes |

---

## 📊 API Endpoints

### Autenticación
```
POST   /api/auth/register        Registrar usuario
POST   /api/auth/login           Iniciar sesión
POST   /api/auth/admin-login     Login de administrador
```

### Información Pública
```
GET    /api/public/info          Obtener info fundación
```

### Donaciones
```
POST   /api/donations/crear      Crear donación
GET    /api/donations/mis-donaciones  Mis donaciones
```

### Administrativo
```
GET    /api/admin/donaciones     Listar todas
PUT    /api/admin/donaciones/:id/verificar  Verificar
GET    /api/admin/contenido      Obtener contenido
PUT    /api/admin/contenido/:seccion  Actualizar
```

---

## 🚀 Pasos para Producción

1. ✅ **Leer:** [SECURITY.md](SECURITY.md)
2. ✅ **Cambiar credenciales:**
   - Admin email y password
   - JWT_SECRET
   - MySQL password
3. ✅ **Configurar:**
   - Dominio personalizado
   - HTTPS/SSL
   - Backups automáticos
4. ✅ **Desplegar:** [DEPLOY.md](DEPLOY.md)
   - Railway (recomendado)
   - Heroku
   - DigitalOcean
   - AWS

---

## ❓ Preguntas Frecuentes

### ¿Cómo cambio la información de la fundación?
Panel Admin → Tab "Contenido" → Editar secciones

### ¿Cómo verifico una donación?
Panel Admin → Tab "Donaciones" → Click en "Verificar"

### ¿Puedo cambiar la cuenta bancaria?
Sí, en `.env`:
```
ACCOUNT_NUMBER=TU_CUENTA
ACCOUNT_HOLDER=TU_NOMBRE
```

### ¿Es seguro para producción?
Sí, pero leer [SECURITY.md](SECURITY.md) primero.

### ¿Puedo usar otra base de datos?
Sí, editar `server/config/database.js`

### ¿Cómo agrego más funcionalidades?
Ver [README.md](README.md) y [GIT_GITHUB.md](GIT_GITHUB.md)

---

## 🔐 Seguridad

### ✅ Ya Implementado
- Contraseñas hasheadas con bcrypt
- Autenticación con JWT
- Validación backend y frontend
- Rutas protegidas
- Sin almacenamiento de datos sensibles

### ⚠️ Antes de Producción
- Cambiar credenciales admin
- Usar JWT_SECRET seguro
- Habilitar HTTPS
- Configurar CORS
- Hacer backups regulares

Ver [SECURITY.md](SECURITY.md) para detalles.

---

## 📞 Soporte y Ayuda

### Documentación
- [INSTALACION.md](INSTALACION.md) - Guía de instalación
- [QUICKSTART.md](QUICKSTART.md) - Comandos rápidos
- [README.md](README.md) - Documentación completa
- [SECURITY.md](SECURITY.md) - Seguridad

### Plataformas
- [Node.js Docs](https://nodejs.org/en/docs/)
- [Express Docs](https://expressjs.com/)
- [MySQL Docs](https://dev.mysql.com/doc/)
- [GitHub Docs](https://docs.github.com)

### Reportar Problemas
1. Crear issue en GitHub
2. Describir el problema
3. Incluir pasos para reproducir
4. Adjuntar logs o screenshots

---

## 🎓 Aprender Más

### Video Tutoriales (Buscar en YouTube)
- Node.js y Express
- MySQL y bases de datos
- JWT y autenticación
- GitHub y Git
- Despliegue a servidor

### Cursos
- freeCodeCamp
- Udemy
- Coursera
- Pluralsight

---

## 📝 Changelog

### v1.0.0 (Release Inicial)
- ✅ Sistema de autenticación completo
- ✅ Gestión de donaciones
- ✅ Panel administrativo
- ✅ Edición de contenido
- ✅ API REST
- ✅ Frontend responsivo
- ✅ Documentación completa

---

## 📄 Licencia

MIT - Libre para usar en proyectos personales y comerciales

---

## 🎉 Gracias

Gracias por usar **ONG Platform**. Esperamos que esta solución 
ayude a tu fundación a crecer y tener un mayor impacto.

**¡Comienza con [INSTALACION.md](INSTALACION.md)! 🚀**

---

**Última actualización:** Marzo 2024
**Versión:** 1.0.0
**Estado:** Listo para Producción ✅
