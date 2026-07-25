# MarketNica — Proyecto Final

Marketplace tecnológico hecho en HTML/CSS/JS puro, con autenticación real
(registro/login) y base de datos usando **Firebase**.

## 📁 Estructura del proyecto

```
marketnica/
├── index.html              ← Home
├── css/styles.css          ← Estilos globales
├── js/
│   ├── firebase-config.js  ← Configuración de Firebase (PONÉ TUS DATOS ACÁ)
│   ├── auth.js             ← Login, registro, logout, sesión
│   ├── cart.js             ← Carrito de compras
│   └── products.js         ← Catálogo de productos
├── img/                     ← Imágenes (reemplazá los placeholders SVG)
└── pages/
    ├── login.html
    ├── registro.html
    ├── productos.html
    ├── producto.html
    ├── carrito.html
    └── perfil.html
```

## 🔧 Paso 1 — Crear tu proyecto de Firebase (gratis)

1. Entrá a **https://console.firebase.google.com**
2. Click en **"Agregar proyecto"** → ponele nombre `marketnica` → seguí los pasos (podés desactivar Google Analytics, no lo necesitás).
3. Dentro del proyecto, click en el ícono **`</>`** ("Agregar app web").
4. Ponele un apodo (ej. "marketnica-web") → **Registrar app**.
5. Firebase te muestra un objeto `firebaseConfig` parecido a esto:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "marketnica-xxxx.firebaseapp.com",
  projectId: "marketnica-xxxx",
  storageBucket: "marketnica-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456",
};
```

6. **Copiá ese objeto completo** y pegalo en `js/firebase-config.js`, reemplazando el objeto de ejemplo que ya está ahí.

## 🔧 Paso 2 — Activar Authentication

1. En el menú izquierdo de Firebase: **Authentication** → **Comenzar**.
2. Pestaña **Sign-in method** → seleccioná **Correo electrónico/contraseña** → **Habilitar** → Guardar.

## 🔧 Paso 3 — Activar Firestore (base de datos)

1. En el menú izquierdo: **Firestore Database** → **Crear base de datos**.
2. Elegí **modo de prueba** (test mode) para empezar rápido — esto permite lectura/escritura libre por 30 días, ideal para tu entrega académica.
3. Elegí la región más cercana (ej. `us-central` o `southamerica-east1`).

> ⚠️ Nota para producción real (no necesario para la entrega académica): en modo de prueba, **cualquiera** puede leer/escribir tu base de datos. Para un proyecto real deberías configurar reglas de seguridad en Firestore. Para la entrega del proyecto esto no es necesario.

## 🆕 Publicar productos (modelo marketplace)

Cualquier usuario logueado puede publicar sus propios productos desde
**"+ Vender"** en el menú (página `pages/publicar.html`). Esto requiere:

- Tener **Firestore** activado (ver Paso 3 abajo).
- El producto publicado queda guardado en la colección `productos` de Firestore,
  con el `uid` del vendedor (`vendedorId`) y su nombre (`vendedorNombre`).
- Desde el **detalle del producto** o desde **"Mi perfil" → Mis productos publicados**,
  el dueño de una publicación puede eliminarla. Otros usuarios no ven ese botón.
- La imagen del producto se ingresa como **una URL** (por ejemplo, subiendo la foto
  a https://imgur.com o cualquier servicio de imágenes y pegando el link). No se
  suben archivos directamente para mantener el proyecto gratis y simple.

> Nota sobre seguridad: en modo de prueba de Firestore, cualquiera puede
> técnicamente borrar cualquier producto llamando directo a la API (no solo
> desde la interfaz). Para la entrega académica esto no es un problema, pero
> si en algún momento querés cerrarlo bien, hay que escribir reglas de seguridad
> en Firestore que validen `request.auth.uid == resource.data.vendedorId` antes
> de permitir el `delete`.

## ✅ Paso 4 — Probar localmente

Como el proyecto usa `type="module"` en el JavaScript, **no podés abrir los archivos `.html` haciendo doble clic** (el navegador bloquea los módulos en `file://`). Necesitás un servidor local:

**Opción A — con Python (si lo tenés instalado):**
```bash
cd marketnica
python3 -m http.server 8000
```
Luego abrí: http://localhost:8000

**Opción B — con la extensión "Live Server" de VS Code:**
Clic derecho sobre `index.html` → "Open with Live Server".

## 🚀 Paso 5 — Subir a internet con dominio gratis (Firebase Hosting)

1. Instalá Node.js si no lo tenés: https://nodejs.org
2. Instalá Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
3. Iniciá sesión:
   ```bash
   firebase login
   ```
4. Dentro de la carpeta `marketnica`, iniciá el proyecto de hosting:
   ```bash
   firebase init hosting
   ```
   - "Use an existing project" → elegí el proyecto que creaste (`marketnica-xxxx`)
   - "What do you want to use as your public directory?" → escribí `.` (punto, significa "esta misma carpeta")
   - "Configure as a single-page app?" → **No**
   - "Set up automatic builds with GitHub?" → **No** (a menos que quieras)
   - Si te pregunta si sobrescribir `index.html` → **No**
5. Desplegá:
   ```bash
   firebase deploy
   ```
6. Al terminar te da una URL gratis tipo:
   ```
   https://marketnica-xxxx.web.app
   ```
   Esa es tu app **en internet, con HTTPS, gratis**. Ese link es el que ponés en tu documento final.

### Importante: autorizar el dominio en Firebase Auth

Una vez desplegado, entrá a **Authentication → Settings → Authorized domains** en la consola de Firebase y verificá que tu dominio `marketnica-xxxx.web.app` esté en la lista (normalmente se agrega automático).

## 📝 Para tu documento final del proyecto

- **Capturas de pantalla**: abrí cada página ya desplegada (`Home`, `Login`, `Registro`, `Productos`, `Detalle de producto`, `Carrito`, `Perfil`) y capturá cada una.
- **Enlace del proyecto**: pegá la URL `https://marketnica-xxxx.web.app` en el documento.
- **Requerimientos funcionales / no funcionales**: ya completados en este mismo proyecto (ver abajo).

## Requerimientos funcionales cubiertos por este código

- Registro de usuarios (Firebase Auth + Firestore)
- Inicio de sesión
- Cierre de sesión
- Ver productos (catálogo)
- Publicar productos (cualquier usuario logueado, modelo marketplace)
- Buscar productos
- Ver detalle de producto
- Agregar al carrito
- Modificar cantidad en el carrito
- Eliminar producto del carrito
- Vaciar carrito
- Ver perfil de usuario (protegido, requiere sesión)
- Diseño responsive (mobile / desktop)

## Requerimientos no funcionales cubiertos

- Interfaz intuitiva y consistente con la identidad visual MarketNica
- Compatible con navegadores modernos (Chrome, Edge, Firefox)
- Tiempo de carga rápido (sin frameworks pesados, solo HTML/CSS/JS)
- Diseño adaptable a distintos tamaños de pantalla
- Organización clara del código (separación en `css/`, `js/`, `pages/`)
