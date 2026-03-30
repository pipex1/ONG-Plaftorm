# 🔐 GUÍA DE SEGURIDAD Y PRODUCCIÓN

## Antes de Pasar a Producción

### ⚠️ CAMBIOS CRÍTICOS OBLIGATORIOS

1. **JWT_SECRET**
   ```bash
   # Generar uno nuevo SEGURO (mínimo 32 caracteres)
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   # Resultado: copiar y pegar en .env
   JWT_SECRET=1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p
   ```

2. **Credenciales Admin**
   ```env
   # cambiar a valores seguros
   ADMIN_EMAIL=tu_email_real@dominio.com
   ADMIN_PASSWORD=ContraseñaSegura123!@#
   ```

3. **Credenciales MySQL**
   ```env
   DB_USER=ong_user       # No usar 'root'
   DB_PASSWORD=*ContrasegnaMuySegura123!@#*  # Contraseña fuerte
   ```

4. **NODE_ENV**
   ```env
   NODE_ENV=production
   ```

### 🛡️ Seguridad de Base de Datos

#### En desarrollo (MySQL local):
```sql
-- Usuario con permisos limitados
CREATE USER 'ong_user'@'localhost' IDENTIFIED BY 'SuperSegura123!@#';
GRANT ALL PRIVILEGES ON ong_platform.* TO 'ong_user'@'localhost';
FLUSH PRIVILEGES;
```

#### En producción (MySQL remoto):
1. **Hosting recomendado:**
   - AWS RDS
   - Google Cloud SQL
   - DigitalOcean Managed Databases
   - PlanetScale (serverless MySQL)

2. **Usuario separado** para la aplicación
3. **Contraseña muy fuerte** (mínimo 16 caracteres)
4. **Backups automáticos** diarios
5. **SSL/TLS** para conexión

### 🔐 Contraseñas

#### Política Actual:
- Mínimo 8 caracteres
- Una mayúscula
- Una minúscula
- Un número o carácter especial

#### Para producción (considerar incrementar):
- Mínimo 10-12 caracteres
- Mayúsculas y minúsculas
- Números y caracteres especiales obligatorios

### 🔑 JWT

#### Expiración actual: 24 horas
#### Para cambiar:
```javascript
// server/routes/auth.js - Línea ~53
const token = jwt.sign(
    { id, email, rol },
    process.env.JWT_SECRET,
    { expiresIn: '24h' }  // ← Cambiar aquí
);
```

#### Opciones recomendadas:
- Acceso: 1 hora
- Refresh token: 7 días

### 🌐 HTTPS y Certificados SSL

#### Obtener certificado gratuito (Let's Encrypt):
```bash
# Usando Certbot
sudo certbot certonly --standalone -d tu-dominio.com
```

#### En el servidor:
```javascript
// server.js
const https = require('https');
const fs = require('fs');

const options = {
    key: fs.readFileSync('ruta_a_private.key'),
    cert: fs.readFileSync('ruta_a_certificate.crt')
};

https.createServer(options, app).listen(443);
```

### 🚫 CORS en Producción

#### Cambiar de:
```javascript
app.use(cors()); // Permite cualquier origen
```

#### A:
```javascript
const corsOptions = {
    origin: 'https://tu-dominio.com',
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
```

### 🔗 Rate Limiting

Agregar limitador de tasas:

```bash
npm install express-rate-limit
```

```javascript
// server.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100 // límite de 100 solicitudes por IP
});

app.use('/api/', limiter);
```

### 🔑 Variables de Entorno en Producción

#### Usar variables del sistema, NO archivos:

```bash
# Railway.app
railway variables set JWT_SECRET=xxxxx
railway variables set DB_PASSWORD=xxxxx

# Heroku
heroku config:set JWT_SECRET=xxxxx

# AWS Lambda / Google Cloud Functions
# usar el dashboard o CLI
```

### 📝 Logs y Monitoreo

```javascript
// server.js - Agregar logging
const fs = require('fs');

const logStream = fs.createWriteStream('logs/access.log', { flags: 'a' });

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});
```

### 📊 Monitoreo Recomendado

- **Sentry** - Error tracking
- **New Relic** - Performance monitoring
- **LogRocket** - Session replay
- **Datadog** - Infrastructure monitoring

### 🚀 Checklist de Despliegue

- [ ] JWT_SECRET generado y configurado
- [ ] Credenciales admin cambiadas
- [ ] MySQL con usuario no-root
- [ ] NODE_ENV=production
- [ ] HTTPS habilitado
- [ ] CORS configurado
- [ ] Rate limiting activo
- [ ] Backups de BD configurados
- [ ] Logs habilitados
- [ ] Dominio configurado
- [ ] Email de recuperación configurado
- [ ] Monitoreo activo

### 🔄 Backup de Base de Datos

#### Manual:
```bash
mysqldump -u root -p ong_platform > backup_$(date +%Y%m%d).sql
```

#### Automático (cron - Linux/Mac):
```bash
# Cada día a las 2 AM
0 2 * * * mysqldump -u ong_user -pPassword ong_platform > /backups/ong_$(date +\%Y\%m\%d).sql
```

#### Automático (Windows Task Scheduler):
```batch
mysql -u ong_user -pPassword ong_platform > C:\backups\ong_%date:~-4,4%%date:~-10,2%%date:~-7,2%.sql
```

### 🔍 Auditoría de Seguridad

Verificar regularmente:
1. Accesos no autorizados en logs
2. Intentos de login fallidos
3. Modificaciones de datos sensibles
4. Cambios en el panel admin

### 📱 Seguridad del Frontend

#### Ya implementado:
- ✅ Validación de entrada
- ✅ Sanitización de datos
- ✅ No almacenar datos sensibles en localStorage
- ✅ Tokens en httpOnly cookies (considerar)

#### Mejorar:
```javascript
// No guardar datos sensibles
// localStorage.setItem('password', password); ❌

// Guardar solo Token (JWT hace el trabajo):
localStorage.setItem('token', token); ✅
```

### 🚨 Manejo de Errores

Cambiar mensajes de error en producción:

```javascript
// NO mostrar en producción:
console.error('Database connection failed:', err); ❌

// Mostrar al usuario:
res.status(500).json({ error: 'Error interno del servidor' }); ✅
```

### 🔐 Protección contra Ataques Comunes

#### SQL Injection
```javascript
// Usar prepared statements (YA IMPLEMENTADO)
db.query('SELECT * FROM users WHERE email = ?', [email]);
```

#### XSS
```javascript
// Limpiar entrada (considerar usar sanitize-html)
npm install sanitize-html
```

#### CSRF
```bash
npm install csurf
# Implementar tokens CSRF para cambios de estado
```

### 🔄 Actualizar Dependencias

```bash
# Verificar vulnerabilidades
npm audit

# Actualizar paquetes
npm update

# Auditar vulnerabilidades conocidas
npm audit fix
```

### 📲 2FA (Autenticación de Dos Factores)

Para versiones futuras:
```bash
npm install speakeasy qrcode
# Implementar 2FA con Google Authenticator
```

---

## Plataformas de Despliegue Recomendadas

### Railway.app (Recomendado - Más fácil)
```bash
railway login
railway init
# Agregar MySQL add-on
railway variables    # Configurar todas
railway up
```

### Heroku
```bash
heroku login
heroku create mi-ong-app
heroku addons:create cleardb:ignite  # MySQL
git push heroku main
heroku config:set JWT_SECRET=xxxxx
```

### DigitalOcean App Platform
- Conectar GitHub
- Detecta Node.js
- Agregar managed MySQL
- Deploy automático en push

### AWS
- EC2 para aplicación
- RDS para base de datos
- CloudFront para CDN
- Route53 para DNS

---

**¡Listo para pasar a producción! 🚀**
