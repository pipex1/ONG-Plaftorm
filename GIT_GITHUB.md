# 📌 GUÍA DE GIT Y GITHUB

## Configuración Inicial de Git

### 1. Inicializar repositorio local
```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu.email@ejemplo.com"

cd ONG-Platform
git init
```

### 2. Crear .gitignore (ya existe)
El archivo `.gitignore` ya contiene:
```
node_modules/
.env              # ← NUNCA commit variables sensibles
.env.local
*.log
.DS_Store         # macOS
.idea/            # IDE
```

**⚠️ IMPORTANTE:** `.env` nunca debe estar en el repositorio

### 3. Primer commit
```bash
git add .
git commit -m "Initial commit: ONG Platform"
```

## Crear Repositorio en GitHub

### 1. Ir a GitHub
- https://github.com/new
- Loguearse (crear cuenta si no tienes)

### 2. Crear nuevo repositorio
```
Repository name: ong-platform
Description: Plataforma de donaciones para fundación
Visibility: Public
Add .gitignore: Node
Add license: MIT
Initialize with README: No (ya tenemos uno)
```

### 3. Copiar URL del repositorio
```
HTTPS: https://github.com/tu-usuario/ong-platform.git
SSH:   git@github.com:tu-usuario/ong-platform.git
```

### 4. Agregar remote y push
```bash
# Agregar remote
git remote add origin https://github.com/tu-usuario/ong-platform.git

# Cambiar rama a main (si es necesario)
git branch -M main

# Subir al repositorio
git push -u origin main
```

## Flujo de Trabajo en Git

### Estructura de ramas recomendada:
```
main              ← Código en producción
├── develop       ← Integración
├── feature/...   ← Nuevas features
└── hotfix/...    ← Correcciones urgentes
```

### 1. Crear rama de feature
```bash
git checkout -b feature/editar-contenido
# Realizar cambios
git add .
git commit -m "feat: agregar edición de contenido"
git push origin feature/editar-contenido
```

### 2. En GitHub - Pull Request
1. GitHub te ofrecerá crear Pull Request
2. Revisar cambios
3. Click "Merge pull request"
4. Confirmar merge
5. Delete branch

### 3. Actualizar rama local
```bash
git checkout main
git pull origin main
```

## Comandos Git Útiles

### Ver estado
```bash
git status
git log --oneline
git diff
```

### Deshacer cambios
```bash
git restore archivo.js      # Descartar cambios sin commit
git revert HEAD             # Deshacer último commit
git reset --hard HEAD~1     # Eliminar último commit (⚠️ cuidado)
```

### Actualizar desde main
```bash
git fetch origin
git rebase origin/main
```

### Stash (guardar sin commit)
```bash
git stash save "mensaje"
git stash list
git stash pop
```

## Publicar en GitHub Pages (frontend estático)

Si necesitas publicar la página sin backend:

```bash
# 1. Editar package.json
"homepage": "https://tu-usuario.github.io/ong-platform"

# 2. Instalar gh-pages
npm install --save-dev gh-pages

# 3. Agregar scripts
"predeploy": "npm run build",
"deploy": "gh-pages -d public"

# 4. Deploy
npm run deploy
```

## Colaboración en GitHub

### 1. Agregar colaboradores
- Ir a Settings → Collaborators
- Agregar usuario por email

### 2. Proteger rama main
- Settings → Branches
- Add rule
- Require pull request reviews
- Require status checks to pass

### 3. Issues y Proyectos
```markdown
### Crear issue
- Ir a Issues
- New issue
- Descripción detallada
- Asignar labels

### Proyecto Kanban
- Projects → New project
- Automated workflow
- Agregar issues
```

## Desempeño y Estadísticas en GitHub

### Insights disponibles:
- **Pulse:** Vista general
- **Network:** Gráfico de ramas
- **Traffic:** Visitas (si es público)
- **Commits:** Historial de commits

## Documentación en README

Tu `README.md` ya contiene:
- ✅ Descripción del proyecto
- ✅ Características
- ✅ Tecnologías
- ✅ Requisitos
- ✅ Instalación
- ✅ Uso
- ✅ Estructura
- ✅ API endpoints
- ✅ Despliegue
- ✅ Troubleshooting

### Badges recomendadas para agregar:
```markdown
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql)
![MIT License](https://img.shields.io/badge/License-MIT-green.svg)
```

## GitHub Actions (CI/CD)

### Crear workflow automático
Archivo: `.github/workflows/tests.yml`
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm test
```

## Seguridad en GitHub

### 1. Personal Access Token (para HTTPS)
```bash
# GitHub → Settings → Developer settings → Personal access tokens
# Copiar token
git clone https://token@github.com/usr/repo.git
```

### 2. SSH Key (recomendado)
```bash
ssh-keygen -t ed25519 -C "tu.email@ejemplo.com"
# GitHub → Settings → SSH and GPG keys
# Agregar public key
git clone git@github.com:usuario/ong-platform.git
```

### 3. Secretos de GitHub (para CI/CD)
- Settings → Secrets and variables
- Agregardatos sensibles que CI/CD necesita

## Flujo Típico de Desarrollo

```bash
# 1. Actualizar main
git checkout main
git pull origin main

# 2. Crear feature branch
git checkout -b feature/nueva-funcionalidad

# 3. Realizar cambios
# ... editar archivos ...

# 4. Guardar cambios
git add .
git commit -m "feat: descripción de cambio"
git push origin feature/nueva-funcionalidad

# 5. En GitHub: Pull Request
# → Review → Merge

# 6. Actualizar local
git checkout main
git pull origin main
git branch -d feature/nueva-funcionalidad
```

## Convención de Commits

```markdown
feat:     Nueva funcionalidad
fix:      Corrección de bug
docs:     Cambios de documentación
style:    Formatos, espacios en blanco
refactor: Refactorización
perf:     Mejoras de rendimiento
test:     Tests o fixtures
chore:    Cambios en dependencias

Ejemplos:
- feat: agregar panel de donaciones
- fix: corregir validación de email
- docs: actualizar README
- chore: actualizar dependencias
```

---

**¡Tu proyecto está listo para GitHub! 🎉**
