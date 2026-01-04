# 🚀 Despliegue en Railway - ContentBoost

## ¿Qué es Railway?

Railway es una plataforma de hosting gratuita que permite desplegar aplicaciones Node.js, Python, Go, etc. sin complicaciones.

**Ventajas:**
- ✅ Hosting gratuito con $5 crédito/mes
- ✅ Dominio automático
- ✅ SSL automático
- ✅ Base de datos gratis
- ✅ Fácil de usar

---

## 📋 Requisitos

1. Cuenta en GitHub (gratuita)
2. Cuenta en Railway (gratuita)
3. Este repositorio con ContentBoost

---

## 🔧 Paso 1: Crear Repositorio en GitHub

### 1.1 Crear cuenta en GitHub (si no tienes)

Ve a https://github.com/signup y crea una cuenta gratuita.

### 1.2 Crear nuevo repositorio

1. Ve a https://github.com/new
2. Nombre: `contentboost`
3. Descripción: "Generador de contenido SaaS con IA"
4. Privado o Público (como prefieras)
5. Haz clic en **"Create repository"**

### 1.3 Subir código a GitHub

```bash
cd ~/contentboost

# Inicializar git
git init
git add .
git commit -m "Initial commit: ContentBoost SaaS"

# Agregar remote (reemplaza USERNAME con tu usuario de GitHub)
git remote add origin https://github.com/USERNAME/contentboost.git
git branch -M main
git push -u origin main
```

**Nota:** GitHub te pedirá autenticación. Usa:
- Usuario: tu usuario de GitHub
- Contraseña: un token de acceso personal (crea uno en Settings → Developer settings → Personal access tokens)

---

## 🚂 Paso 2: Desplegar en Railway

### 2.1 Crear cuenta en Railway

1. Ve a https://railway.app
2. Haz clic en **"Start Free"**
3. Elige **"GitHub"** para autenticación
4. Autoriza Railway a acceder a tu GitHub

### 2.2 Crear nuevo proyecto

1. En el dashboard de Railway, haz clic en **"New Project"**
2. Selecciona **"Deploy from GitHub"**
3. Busca y selecciona el repositorio `contentboost`
4. Haz clic en **"Deploy"**

### 2.3 Configurar variables de entorno

1. En el proyecto de Railway, ve a la pestaña **"Variables"**
2. Agrega estas variables:

```
PORT=3000
JWT_SECRET=your-super-secret-key-change-this-in-production
NODE_ENV=production
```

3. Haz clic en **"Save"**

### 2.4 Esperar a que se despliegue

Railway automáticamente:
- Detectará que es una app Node.js
- Instalará dependencias
- Iniciará el servidor
- Te dará un dominio automático

Esto toma 2-5 minutos.

---

## 🌐 Paso 3: Acceder a tu App

### 3.1 Obtener URL pública

1. En el dashboard de Railway, ve a **"Deployments"**
2. Busca la URL pública (algo como `contentboost-production.up.railway.app`)
3. ¡Esa es tu URL!

### 3.2 Actualizar frontend

Si el frontend está en Vercel o similar, actualiza la variable de entorno:

```
VITE_API_URL=https://contentboost-production.up.railway.app
```

---

## 🎯 Usar ContentBoost Online

1. Abre tu URL: `https://contentboost-production.up.railway.app`
2. Haz clic en **"Registrarse"**
3. Crea una cuenta
4. ¡Comienza a generar contenido!

---

## 💾 Actualizar tu App

Cada vez que hagas cambios:

```bash
cd ~/contentboost

git add .
git commit -m "Descripción del cambio"
git push origin main
```

Railway automáticamente:
- Detectará los cambios
- Recompilará la app
- Desplegará la nueva versión

---

## 🔍 Monitorear tu App

En el dashboard de Railway puedes:

- Ver logs en tiempo real
- Monitorear uso de recursos
- Ver historial de deployments
- Configurar alertas

---

## 🐛 Troubleshooting

### Error: "Build failed"

Revisa los logs en Railway:
1. Ve a **"Deployments"**
2. Haz clic en el deployment fallido
3. Lee los logs para ver el error

Causas comunes:
- Falta de dependencias
- Errores de sintaxis
- Variables de entorno faltantes

### Error: "App crashed"

Revisa los logs:
1. Ve a **"Logs"**
2. Busca el error
3. Corrige en tu código local
4. Haz push a GitHub

### Error: "Port already in use"

Railway asigna automáticamente el puerto. Asegúrate que tu app usa la variable `PORT`:

```javascript
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {...});
```

---

## 💰 Costos

**Gratis:**
- $5 crédito/mes (suficiente para ContentBoost)
- Después: $0.000463/hora por GB de RAM

**Ejemplo:**
- 512MB RAM: ~$3.50/mes
- 1GB RAM: ~$7/mes

---

## 🔐 Seguridad

### Cambiar JWT_SECRET

En producción, NUNCA uses la clave por defecto:

1. Genera una clave segura:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

2. En Railway, actualiza la variable:
   ```
   JWT_SECRET=<tu-clave-generada>
   ```

3. Redeploy automáticamente

### Usar HTTPS

Railway automáticamente usa HTTPS. ¡Seguro por defecto!

---

## 📈 Próximos Pasos

1. **Agregar dominio personalizado**
   - En Railway → Settings → Domains
   - Agrega tu dominio (ej: contentboost.com)

2. **Integrar OpenAI**
   - Obtén API key
   - Agrega a variables de entorno
   - Redeploy

3. **Integrar Stripe**
   - Crea cuenta en Stripe
   - Agrega API keys
   - Implementa checkout

4. **Escalar**
   - Aumenta RAM si necesitas
   - Agrega base de datos PostgreSQL
   - Usa Redis para caché

---

## 📞 Soporte

- **Railway Docs:** https://docs.railway.app
- **Railway Community:** https://discord.gg/railway
- **GitHub Issues:** Crea un issue en tu repo

---

## ✅ Checklist de Deployment

- [ ] Cuenta GitHub creada
- [ ] Repositorio creado
- [ ] Código pusheado a GitHub
- [ ] Cuenta Railway creada
- [ ] Proyecto creado en Railway
- [ ] Variables de entorno configuradas
- [ ] Deployment completado
- [ ] App accesible en URL pública
- [ ] Frontend actualizado con API URL
- [ ] Primer usuario registrado
- [ ] Contenido generado exitosamente

---

*Guía de deployment: Enero 2026*

**¡Listo para producción!** 🎉
