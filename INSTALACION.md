# ⚡ INSTALACIÓN PASO A PASO (5 MINUTOS)

## Requisitos
- ✅ Node.js (descargar de https://nodejs.org)
- ✅ MySQL (descargar de https://dev.mysql.com/downloads/mysql/)
- ✅ Git (opcional, pero recomendado)

---

## 📋 PASO 1: Descargar el Proyecto

### Opción A: Clonar desde GitHub (si ya lo forkeaste)
```bash
git clone https://github.com/tu-usuario/ong-platform.git
cd ong-platform
```

### Opción B: Descargar manualmente
1. GitHub → Code → Download ZIP
2. Descomprimir carpeta
3. Abrir terminal en la carpeta

---

## 🔧 PASO 2: Instalar Dependencias

```bash
npm install
```

Esperar a que termine (2-5 minutos)

---

## 🗄️ PASO 3: Crear Base de Datos

### En Windows (CMD o PowerShell):
```bash
mysql -u root -p < database\schema.sql
```

Ingresar contraseña de MySQL

### En macOS/Linux:
```bash
mysql -u root -p < database/schema.sql
```

**Resultado esperado:** Sin errores

---

## 🔐 PASO 4: Configurar .env

El archivo `.env` ya existe. Editar con tu editor (VSCode, Notepad++):

```
DB_PASSWORD=TU_CONTRASEÑA_MYSQL  ← CAMBIAR
JWT_SECRET=xxx                    ← CAMBIAR
```

**Solo cambiar esas 2 líneas** en desarrollo

---

## ▶️ PASO 5: Iniciar Servidor

```bash
npm run dev
```

Ver mensaje:
```
🚀 Servidor ejecutándose en http://localhost:3000
```

---

## ✅ PASO 6: Verificar que Funciona

### En tu navegador:
1. Abre http://localhost:3000
2. Deberías ver la página principal

### Pruebas rápidas:
- [ ] Click en "Registrarse" → crear usuario
- [ ] Click en "Donar" → llenar formulario
- [ ] Ir a /admin-login → ingresar admin
- [ ] Ver panel de administración

---

## 🎉 ¡Completado!

Tu plataforma está corriendo.

### Próximos pasos:
1. **Cambiar información:** Admin → Tab "Contenido"
2. **Cambiar credenciales admin:** En .env (SECURITY.md)
3. **Busca a producción:** Ver DEPLOY.md
4. **Subir a GitHub:** Ver GIT_GITHUB.md

---

## 🆘 Problemas Comunes Durante Instalación

### ❌ "npm: command not found"
```
✓ Node.js no está instalado
✓ Descargar de https://nodejs.org
✓ Reiniciar terminal después
```

### ❌ "mysql: command not found"
```
✓ MySQL no en PATH
✓ Windows: C:\Program Files\MySQL\MySQL Server 8.0\bin
✓ Agregar a variables de entorno
```

### ❌ "Database connection failed"
```
✓ MySQL no está corriendo
✓ Windows: Services → MySQL80 → Start
✓ macOS: brew services start mysql
✓ Linux: sudo systemctl start mysql
```

### ❌ "Port 3000 already in use"
```
✓ Otro programa usa puerto 3000
✓ Opción: cambiar en .env a PORT=3001
✓ O: lsof -ti:3000 | xargs kill -9  (Mac/Linux)
```

### ❌ "Cannot find module..."
```
✓ Dependencias no instaladas
✓ Ejecutar: npm install
```

---

## 📁 Carpetas Principales Explicadas

```
ONG-Platform/
├── server/           ← Tu backend (programado en Node.js)
├── public/           ← Tu frontend (HTML, CSS, JavaScript)
└── database/         ← Script para crear BD (schema.sql)
```

---

## 🔑 contraseñas de Prueba

### Usuario Regular:
- Crear nuevo en: http://localhost:3000/registro
- Requisitos:
  - Email válido
  - Contraseña: mín 8 caracteres, mayúscula, minúscula, número

### Administrador:
- Email: `admin@fundacion.com`
- Contraseña: `AdminPassword123!`
- URL: http://localhost:3000/admin-login

---

## 📊 Estructura de Carpetas Después de Instalar

```bash
ONG-Platform
├── node_modules/      ← Librerías (generado por npm install)
├── server/
│   ├── config/
│   ├── middleware/
│   └── routes/
├── public/
│   ├── css/
│   ├── js/
│   └── *.html
├── database/
│   └── schema.sql
├── package.json
├── .env               ← Editar aquí
├── server.js
└── ...
```

---

## 🎯 Flujo de Desarrollo

```
1. Editar código (ej: public/js/app.js)
   ↓
2. Guardar archivo
   ↓
3. Navegador se recarga automáticamente (Ctrl+R)
   ↓
4. Ver cambios en http://localhost:3000
```

---

## 💡 Consejos

- **Usar VSCode:** Mejor editor para este proyecto
- **En la terminal:** Ctrl+C detiene el servidor
- **Logs:** Ve en la terminal errores y información
- **Limpiar caché:** Ctrl+Shift+Delete en navegador
- **Consola del navegador:** F12 → Console para ver errores JS

---

## 📚 Documentación Completa

- **QUICKSTART.md** - Comandos rápidos
- **SECURITY.md** - Seguridad y producción
- **DEPLOY.md** - Cómo subir a internet
- **GIT_GITHUB.md** - Git y GitHub
- **README.md** - Documentación técnica

---

## ✨ Listo Para Comenzar

```bash
# Resumen de comandos
npm install              # Instalar dependencias
mysql -u root -p < database/schema.sql  # Crear BD
npm run dev              # Iniciar servidor
```

**¡Abre http://localhost:3000 en tu navegador! 🎉**

---

### Preguntas?
Ver **FAQ en README.md** o **GIT_GITHUB.md** para soporte
