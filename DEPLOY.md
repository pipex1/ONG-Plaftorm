# 🚀 GUÍA DE DESPLIEGUE A PRODUCCIÓN

Elige tu plataforma favorita y sigue los pasos:

---

## 1️⃣ RAILWAY.APP (⭐ RECOMENDADO - Más Fácil)

Railway es la opción más fácil y rápida para desplegar.

### Paso 1: Registrarse
1. Ir a https://railway.app
2. Click "Start a Project"
3. Conectar con GitHub (más fácil)

### Paso 2: Crear Proyecto
```bash
# En tu carpeta local
npm install -g @railway/cli
railway login
railway init
```

### Paso 3: Agregar MySQL
```bash
# En el dashboard de Railway
1. Dashboard → New Service
2. Seleccionar MySQL
3. Crear base de datos
```

### Paso 4: Configurar Variables
```bash
railway variables

# Escribir cada variable:
DB_HOST=railway-mysql-host
DB_USER=root
DB_PASSWORD=xxx (copiado de Railway)
DB_NAME=railway
JWT_SECRET=xxx (generar nuevo)
ADMIN_EMAIL=admin@fundacion.com
ADMIN_PASSWORD=AdminPassword123!
PORT=3000
NODE_ENV=production
ACCOUNT_NUMBER=166-236123-19
ACCOUNT_HOLDER=Juan Felipe
```

### Paso 5: Deploy
```bash
railway up
```

### URL Final
```
https://tu-proyecto.railway.app
```

**Ventajas:**
- ✅ Súper fácil
- ✅ MySQL incluido
- ✅ Auto-deploy con Git
- ✅ Generous free tier

---

## 2️⃣ HEROKU (Sin Free Tier desde Nov 2022)

Necesita tarjeta de crédito, pero es muy estable.

### Paso 1: Instalar Heroku CLI
```bash
# Windows/macOS/Linux
npm install -g heroku
heroku login
```

### Paso 2: Crear Aplicación
```bash
# En la carpeta del proyecto
heroku create mi-ong-platform
```

### Paso 3: Agregar MySQL
```bash
# MySQL de ClearDB
heroku addons:create cleardb:ignite

# Ver credenciales
heroku config
# Copiar CLEARDB_DATABASE_URL
```

### Paso 4: Configurar Variables
```bash
heroku config:set JWT_SECRET=xxxxx
heroku config:set ADMIN_EMAIL=admin@fundacion.com
heroku config:set ADMIN_PASSWORD=xxxxx
heroku config:set NODE_ENV=production
```

### Paso 5: Deploy
```bash
git push heroku main
```

### Ver logs
```bash
heroku logs --tail
```

### URL Final
```
https://mi-ong-platform.herokuapp.com
```

---

## 3️⃣ DIGITALOCEAN APP PLATFORM

Bueno para escalado futuro.

### Paso 1: Crear Cuenta y Conectar GitHub
1. Ir a https://www.digitalocean.com
2. Sign Up
3. Crear Personal Access Token
4. GitHub → Settings → OAuth Applications → Authorize DO

### Paso 2: Crear App
1. Dashboard → Apps
2. "Create App"
3. Seleccionar tu repositorio
4. Seleccionar rama: main
5. Configurar recursos

### Paso 3: Agregar MySQL
1. Durante configuración: "Add Database"
2. Seleccionar MySQL

### Paso 4: Configurar Build
```
Source: GitHub
Repository: tu-usuario/ong-platform
Branch: main
Dockerfile path: optional
Build command: npm install
Run command: npm start
```

### Paso 5: Environment Variables
Copiar todas las variables del `.env`

### Deploy
Click "Deploy" - esperar ~5 minutos

### URL Final
```
https://tu-ong-xxxxx.ondigitalocean.app
```

---

## 4️⃣ RENDER (Alternativa a Heroku)

Similar a Heroku pero con mejor free tier.

### Paso 1: Registrarse
https://render.com

### Paso 2: Conectar GitHub
Settings → GitHub → Connect account

### Paso 3: Crear Web Service
1. Dashboard → New Service → Web Service
2. Seleccionar repositorio
3. Configurar:
   ```
   Build Command: npm install
   Start Command: npm start
   Environment: Node
   ```

### Paso 4: Agregar Base de Datos
1. Dashboard → New Service → PostgreSQL
   (Nota: Render usa PostgreSQL, necesitarás adaptar código)

   O usar MySQL remoto de otro lado

### Paso 5: Environment Variables
Agregar todas las variables en Settings

### Deploy
Auto-deploy en cada push a main

---

## 5️⃣ AWS (Para Escalado Enterprise)

Más complejo pero muy poderoso.

### Opción A: Elastic Beanstalk (Más Fácil)

```bash
# Instalar EB CLI
pip install awsebcli

# En la carpeta del proyecto
eb init -p node.js-16 mi-ong
eb create mi-ong-env
eb setenv VARIABLE=valor
eb deploy
```

### Opción B: EC2 + RDS

1. Crear instancia EC2 (Ubuntu 20.04)
2. SSH a la instancia
3. Instalar Node.js
4. Clonar repositorio
5. Crear RDS MySQL
6. Configurar security groups
7. Usar PM2 para mantener app viva

```bash
npm install -g pm2
pm2 start server.js --name "ong-app"
pm2 startup
pm2 save
```

---

## 6️⃣ LOCALHOST A INTERNET (Para Testing Rápido)

Exponer tu servidor local temporalmente:

### Opción A: Ngrok
```bash
npm install -g ngrok
ngrok http 3000
# URL pública: https://xxxx-xx-xxx-xxx.ngrok.io
```

### Opción B: Cloudflare Tunnel
```bash
npm install -g @cloudflare/wrangler
wrangler tunnel --url http://localhost:3000
```

---

## 📋 CHECKLIST PRE-DEPLOY

Antes de desplegar a cualquier plataforma:

- [ ] Cambiar JWT_SECRET
- [ ] Cambiar credenciales admin
- [ ] Verificar NODE_ENV=production
- [ ] Cambiar contraseña MySQL
- [ ] HTTPS habilitado
- [ ] Backups configurados
- [ ] Logs habilitados
- [ ] CORS configurado para tu dominio
- [ ] Base de datos existe y está actualizada
- [ ] Pruebas locales exitosas

---

## 🔗 CONFIGURAR DOMINIO PERSONALIZADO

### En Railway:
1. Dashboard → Settings → Domains
2. Click "Add custom domain"
3. Seguir instrucciones DNS

### En Heroku:
```bash
heroku domains:add mi-dominio.com
# Configurar DNS en registrador
```

### En DigitalOcean:
1. App Platform → Settings
2. Agregardominio
3. Actualizar registrador DNS

---

## 🔒 CAMBIOS DE SEGURIDAD POR PLATAFORMA

### Railway
- Secret variables automáticamente privadas
- ✅ Seguro por defecto

### Heroku
```bash
heroku config --sensitive
# Muestra variables sensibles ocultas
```

### DigitalOcean
- Encrypted environment variables
- ✅ HTTPS automático

---

## 📊 COMPARATIVA DE PLATAFORMAS

| Plataforma | Precio | Dificultad | Escalado | Recomendación |
|-----------|--------|-----------|----------|---------------|
| Railway | $5-10/mes | ⭐ Muy Fácil | Bueno | ✅ MEJOR |
| Heroku | $7-50/mes | ⭐ Fácil | Bueno | ✅ ESTABLE |
| DigitalOcean | $4-20/mes | ⭐⭐ Medio | Muy Bueno | ✅ ESCALABLE |
| Render | Free-$100 | ⭐ Fácil | Medio | ✅ BUENA |
| AWS | Variable | ⭐⭐⭐ Difícil | Excelente | ⚠️ COMPLEJO |
| Vercel | Free | ⭐⭐⭐ Difícil | Bueno | ❌ FRONTEND |

---

## 🆘 Problemas Comunes en Deploy

### Error: Cannot find module 'express'
```bash
# Asegúrate de hacer:
npm install
git commit -m "add lock file"
git push
```

### Error: Database connection failed
```bash
# Verificar:
1. Credenciales correctas
2. Host correcto (no localhost)
3. BD existe
4. Firewall permite conexión
```

### Error: Port already in use
```bash
# Railway asigna PORT automáticamente
# Usar: const PORT = process.env.PORT || 3000;
```

### App crashes en startup
```bash
# Ver logs:
heroku logs --tail
railway logs
render logs
```

---

## 🎯 PRÓXIMOS PASOS

1. **Dominios Custom**
   - Comprar dominio (GoDaddy, Namecheap)
   - Configurar DNS con tu plataforma

2. **Email**
   - Transactional: SendGrid, Mailgun
   - Para: confirmación, recuperación, notificaciones

3. **CDN**
   - Cloudflare (free) - para assets estáticos
   - Más rápido en cualquier región

4. **Monitoreo**
   - New Relic, Datadog, LogRocket
   - Alertas de errores

5. **Analytics**
   - Google Analytics
   - Mixpanel

---

## 📞 Soporte por Plataforma

| Plataforma | Soporte | Docs |
|-----------|---------|------|
| Railway | Community | https://docs.railway.app |
| Heroku | Email | https://devcenter.heroku.com |
| DigitalOcean | Tickets | https://docs.digitalocean.com |
| Render | Community | https://render.com/docs |
| AWS | Phone/Chat | https://aws.amazon.com/support |

---

**¡Elige tu plataforma y ¡vuela! 🚀**
