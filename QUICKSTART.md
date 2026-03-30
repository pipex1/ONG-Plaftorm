# 🚀 GUÍA DE INICIO RÁPIDO

## Pasos para Ejecutar el Proyecto Localmente

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Crear Base de Datos MySQL

#### Opción A: Usando comando (recomendado)
```bash
mysql -u root -p < database/schema.sql
```

#### Opción B: Manualmente en MySQL Workbench
1. Abre MySQL Workbench
2. Conéctate a tu servidor MySQL
3. Abre `database/schema.sql`
4. Ejecuta (Ctrl + Enter)

### 3. Configurar Variables (.env)

El archivo `.env` ya está configurado con valores por defecto:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password_here  ← CAMBIAR CON TU PASSWORD
DB_NAME=ong_platform
```

**Cambios importantes:**
1. `DB_PASSWORD` - Tu contraseña de MySQL
2. `JWT_SECRET` - Generar uno nuevo:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

### 4. Iniciar Servidor

**Desarrollo (recomendado - con auto-reload):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

### 5. Acceder a la Plataforma

| Página | URL | Descripción |
|--------|-----|-------------|
| Principal | http://localhost:3000 | Página de inicio |
| Login | http://localhost:3000/login | Acceso de usuarios |
| Registro | http://localhost:3000/registro | Crear cuenta |
| Admin | http://localhost:3000/admin-login | Acceso administrativo |

## 👥 Cuentas de Prueba

### Usuario Regular
- **Crear:** Click en "Registrarse" en `/registro`
- **Password requerida:** Min 8 caracteres, mayúscula, minúscula, número/especial

### Administrador
- **Email:** `admin@fundacion.com`
- **Password:** `AdminPassword123!`
- **URL:** http://localhost:3000/admin-login

⚠️ **Cambiar estas credenciales antes de producción**

## 🧪 Pruebas Rápidas

### 1. Crear usuario
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@test.com",
    "nombre": "Juan",
    "apellido": "Pérez",
    "password": "Test123!@#"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@test.com",
    "password": "Test123!@#"
  }'
```

### 3. Crear donación
```bash
curl -X POST http://localhost:3000/api/donations/crear \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Pérez",
    "correo": "juan@example.com",
    "monto": 50000
  }'
```

## ⚙️ Requisitos de Contraseña

Para registrarse o crear cuenta:
- ✓ Mínimo 8 caracteres
- ✓ Una mayúscula (A-Z)
- ✓ Una minúscula (a-z)
- ✓ Un número (0-9) O carácter especial (!@#$%^&*)

**Ejemplo válido:** `MiPassword123!`

## 🐛 Errores Comunes

### Error: "Database connection failed"
```
✓ Verificar que MySQL está ejecutándose
✓ Revisar credenciales en .env
✓ Verificar que la BD "ong_platform" existe
```

### Error: "listen EADDRINUSE :::3000"
```bash
# Puerto 3000 está en uso
# Opción 1: Matar proceso
lsof -ti:3000 | xargs kill -9  # macOS/Linux
# O cambiar puerto en .env: PORT=3001
```

### Error: "Cannot find module 'express'"
```bash
# Instalar dependencias
npm install
```

## 📊 Verificar que todo funciona

1. ✅ Abrir http://localhost:3000
2. ✅ Ver página de inicio cargada
3. ✅ Click en "Registrarse"
4. ✅ Crear usuario de prueba
5. ✅ Login con la cuenta
6. ✅ Ir a /admin-login
7. ✅ Login como admin (email: admin@fundacion.com)
8. ✅ Ver panel con estadísticas

## 📚 Estructura de Carpetas

```
ONG-Platform/
├── server/          → Backend (Node.js + Express)
├── public/          → Frontend (HTML + CSS + JS)
├── database/        → Scripts SQL
├── server.js        → Archivo principal
├── package.json     → Dependencias
├── .env             → Variables de configuración
├── .gitignore       → Git ignorar
└── README.md        → Documentación completa
```

## 🔄 Flujo de Funcionamiento

```
usuario visita http://localhost:3000
        ↓
    Lee index.html
        ↓
   Ejecuta app.js + index.js
        ↓
  Llama a /api/public/info
        ↓
   Muestra contenido
        ↓
Usuario puede registrarse o donar
```

## 🚀 Próximos Pasos

1. **Cambiar credenciales admin** antes de producción
2. **Cambiar JWT_SECRET** - Usar comando mostrado arriba
3. **Actualizar información** de la fundación en panel admin
4. **Configurar cuenta bancaria** real en .env
5. **Subir a GitHub** con `.env` en `.gitignore`
6. **Desplegar** a Heroku, Railway o tu servidor preferido

## 📞 Soporte

Si tienes problemas:
1. Verifica que MySQL está ejecutándose
2. Revisa credenciales en .env
3. Comprueba que el puerto 3000 está libre
4. Revisa la consola para mensajes de error

---

**¡Listo para empezar! 🎉**
