# 🏗️ Arquitectura del Sistema

## Diagrama General

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENTE (NAVEGADOR)                         │
│  HTML5 | CSS3 | JavaScript Vanilla | LocalStorage (Token JWT)  │
└───────────────────────┬─────────────────────────────────────────┘
                        │ HTTP/HTTPS
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                    NODE.JS + EXPRESS.JS                         │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              MIDDLEWARES                                 │  │
│  │  ├─ CORS                                                 │  │
│  │  ├─ Body Parser (JSON)                                   │  │
│  │  └─ Auth (JWT Verification)                             │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              RUTAS (ROUTES)                              │  │
│  │  ├─ /api/auth/         → Autenticación                   │  │
│  │  ├─ /api/public/       → Info pública                    │  │
│  │  ├─ /api/donations/    → Donaciones                      │  │
│  │  └─ /api/admin/        → Administración                  │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              SERVICIOS                                   │  │
│  │  ├─ Autenticación (JWT)                                  │  │
│  │  ├─ Encriptación (bcrypt)                                │  │
│  │  ├─ Validación (express-validator)                       │  │
│  │  └─ Base de datos (mysql2)                               │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────┬─────────────────────────────────────────┘
                        │ TCP/IP
                        ▼
┌─────────────────────────────────────────────────────────────────┐
│                       MySQL (BD)                                │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │ USERS    │  │ DONATIONS│  │ CONTENT  │  │ LOGS     │     │
│  │ ────────── │  │ ────────── │  │ ────────── │  │ ────────── │     │
│  │ id       │  │ id       │  │ id       │  │ id       │     │
│  │ email    │  │ user_id  │  │ seccion  │  │ evento   │     │
│  │ password │  │ nombre   │  │ contenido│  │ usuario  │     │
│  │ nombre   │  │ monto    │  │ fecha_upd│  │ fecha    │     │
│  │ rol      │  │ estado   │  │          │  │ datos    │     │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Flujo de Autenticación (JWT)

```
┌─────────────────────────────────────────┐
│  1. Usuario: email + contraseña         │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  2. Server valida datos                 │
│     - Email existe en BD                │
│     - Contraseña es correcta (bcrypt)   │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  3. Generar JWT Token                   │
│     payload: {id, email, rol}           │
│     secret: JWT_SECRET                  │
│     expiración: 24h                     │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  4. Enviar token al cliente             │
│     localStorage.setItem('token', jwt)  │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  5. Próximas solicitudes                │
│     Authorization: Bearer {token}       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  6. Server verifica token               │
│     - Token no expirado                 │
│     - Firma válida                      │
│     - Usuario existe                    │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│  ✅ Acceso autorizado                   │
└─────────────────────────────────────────┘
```

---

## Flujo de Donación

```
┌──────────────────────────┐
│ Usuario completa:        │
│ Nombre                   │
│ Email                    │
│ Monto                    │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│ Validación Frontend:     │
│ ✓ Email válido          │
│ ✓ Monto > 0             │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ POST /api/donations/crear                │
│ Backend valida:                          │
│ ✓ Datos completos                        │
│ ✓ Monto válido                           │
│ ✓ Email válido                           │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ Guardar en BD como "pendiente"           │
│ INSERT INTO donations                    │
│ (usuario_id, nombre, email,              │
│  monto, estado='pendiente')              │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ Enviar respuesta al usuario con:         │
│ - ID de donación                         │
│ - Número de cuenta bancaria              │
│ - Fecha de registro                      │
│ - Instrucciones de pago                  │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ Usuario realiza transferencia            │
│ (Por fuera del sistema)                  │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ Admin entra a panel                      │
│ Ve donación como "pendiente"             │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ Admin hace clic en "Verificar"           │
│ Selecciona: verificado                   │
│ Agrega referencia de banco               │
│ Notas opcionales                         │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ PUT /api/admin/donaciones/:id/verificar  │
│ UPDATE donaciones                        │
│ SET estado='verificado',                 │
│     referencia='xxx',                    │
│     verificado_por=admin_id              │
└────────────┬─────────────────────────────┘
             │
             ▼
┌──────────────────────────────────────────┐
│ ✅ Donación verificada                   │
│ Tabla actualizada                        │
│ Admin ve en tiempo real                  │
└──────────────────────────────────────────┘
```

---

## Estructura de Carpetas Explicada

```
server/
├── config/
│   └── database.js
│       └─ Crea conexión a MySQL
│       └─ Maneja error de conexión
│
├── middleware/
│   └── auth.js
│       └─ authenticateToken() - Verifica JWT
│       └─ authorizeAdmin() - Verifica si es admin
│
└── routes/
    ├── auth.js
    │   └─ /register - Crear usuario
    │   └─ /login - Iniciar sesión
    │   └─ /admin-login - Login admin
    │
    ├── public.js
    │   └─ /info - Obtener info fundación
    │
    ├── donations.js
    │   └─ /crear - Nueva donación
    │   └─ /mis-donaciones - Ver mis donaciones
    │
    └── admin.js
        └─ /donaciones - Ver todas
        └─ /donaciones/:id/verificar - Verificar
        └─ /contenido - Editar

public/
├── js/
│   ├── app.js
│   │   └─ API client
│   │   └─ Auth management
│   │   └─ UI helpers
│   │   └─ Validators
│   │
│   ├── index.js - Lógica página principal
│   ├── login.js - Lógica login usuario
│   ├── register.js - Lógica registro
│   ├── admin-login.js - Lógica admin login
│   └── admin.js - Lógica panel admin
│
├── css/
│   └── styles.css - Todos los estilos
│
└── *.html - Páginas HTML
```

---

## Ciclo de Vida de una Solicitud

```
1. Cliente (navegador)
   └─ Usuario interactúa con interfaz
   └─ JavaScript captura evento
   └─ Valida datos localmente
   └─ Llama a api.request()

2. Fetch API
   └─ Prepara headers
   └─ Agrega token JWT (si existe)
   └─ Envía HTTP request

3. Express.js (servidor)
   └─ Recibe solicitud
   └─ Pasa por middlewares:
      └─ CORS check
      └─ Body parser (JSON)
      └─ Route matching
   
4. Route Handler
   └─ Valida entrada (express-validator)
   └─ Verifica autenticación (si necesita)
   └─ Executa lógica
   └─ Accede a BD

5. MySQL
   └─ Ejecuta query
   └─ Retorna resultados

6. Route retorna response
   └─ JSON con resultado
   └─ Status code apropiado

7. Cliente recibe response
   └─ Procesa JSON
   └─ Actualiza UI
   └─ Muestra confirmación
```

---

## Componentes Clave

### 1. Autenticación (JWT)
```
Token = header.payload.signature

header: {alg: "HS256", typ: "JWT"}
payload: {id, email, rol, iat, exp}
signature: HMAC(header + payload, JWT_SECRET)
```

### 2. Encriptación (bcrypt)
```
Contraseña en claro
    ↓
    └─ bcrypt.hash(password, 10)
    └─ Genera salt + hash
    ↓
Almacena en BD

Al verificar:
Contraseña ingresada
    └─ bcrypt.compare(input, hash_en_bd)
    └─ True/False
```

### 3. Base de Datos (MySQL)
```
Usuarios
├─ id (PK)
├─ email (UQ)
├─ password (hashed)
├─ nombre, apellido
├─ rol (usuario | admin)

Donaciones
├─ id (PK)
├─ usuario_id (FK → users)
├─ monto, estado
├─ verificado_por (FK → users)

Content
├─ id (PK)
├─ seccion (UQ)
├─ contenido
├─ actualizado_por (FK)
```

---

## Seguridad en Capas

```
┌────────────────────────┐
│ Frontend               │
│ ├─ Validación datos   │
│ ├─ HTTPS              │
│ └─ Token en localStorage
└────────────────────────┘
         ↓
┌────────────────────────┐
│ Network               │
│ └─ HTTPS/TLS         │
└────────────────────────┘
         ↓
┌────────────────────────┐
│ Backend               │
│ ├─ Express.js        │
│ ├─ CORS              │
│ ├─ Rate limiting     │
│ └─ Validación input  │
└────────────────────────┘
         ↓
┌────────────────────────┐
│ Autenticación        │
│ ├─ JWT verify        │
│ ├─ Role check        │
│ └─ Token refresh     │
└────────────────────────┘
         ↓
┌────────────────────────┐
│ Base de Datos        │
│ ├─ Prepared statements│
│ ├─ User auth         │
│ ├─ Conexión encriptada
│ └─ Backups encrypted  │
└────────────────────────┘
```

---

## Estados de Donación

```
┌─────────────┐
│  CREADA     │
│ (pendiente) │
└──────┬──────┘
       │ Usuario realiza transferencia
       │ Admin verifica
       ▼
┌──────────────────┐
│ VERIFICADA       │
│ (verificado)     │
└──────────────────┘
       
       Alternativa:
       │ Admin rechaza
       ▼
   ┌──────────────┐
   │ RECHAZADA    │
   │ (rechazado)  │
   └──────────────┘
```

---

## Integración Futura (Roadmap)

```
Presente (v1.0)
├─ Autenticación JWT ✅
├─ Donaciones manuales ✅
├─ Panel admin ✅
└─ Base de datos MySQL ✅

Futuro (v2.0+)
├─ 2FA (Google Authenticator)
├─ Email notifications
├─ Reportes PDF
├─ Integración Stripe (opcional)
├─ Dashboard mejorado
├─ API móvil
├─ Certificados blockchainidez
└─ Multi-idioma
```

---

**La arquitectura está diseñada para ser:**
- ✅ Segura (JWT, bcrypt, validación)
- ✅ Escalable (Node.js + MySQL)
- ✅ Profesional (Manejo de errores)
- ✅ Mantenible (Código limpio)
- ✅ Documentada (Justo lo que estás leyendo)
