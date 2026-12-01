# 🦅 Alas de Mártir — E-Commerce de Indumentaria Urbana

> Proyecto Final del curso **Front-End JS** · Talento Tech · 2C 2026

[![Sitio en GitHub Pages](https://img.shields.io/badge/VER%20SITIO-GITHUB%20PAGES-black?style=for-the-badge&logo=github&logoColor=white&labelColor=555555)](https://juanmartinmartore.github.io/Proyecto-final---Front---End-JS/)

---

## 📌 Descripción

**Alas de Mártir** es un e-commerce estático desarrollado con HTML5 semántico, CSS3 puro y JavaScript vanilla. El proyecto transforma un sitio estático en una tienda online dinámica e interactiva para una marca de ropa urbana y streetwear argentina.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| **HTML5 semántico** | Estructura accesible con `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` |
| **CSS3 puro** | Flexbox (catálogo), CSS Grid (reseñas y contacto), Media Queries responsivas |
| **Google Fonts** | Bebas Neue (títulos) + Inter (cuerpo) |
| **JavaScript ES6+** | `fetch()`, `async/await`, `localStorage`, manipulación dinámica del DOM |
| **Formspree** | Envío de formulario de contacto sin backend |

---

## 📂 Estructura del proyecto

```
alas-de-martir/
├── index.html              # Página principal: catálogo, lookbook, reseñas
├── README.md               # Documentación del proyecto
├── pages/
│   └── contacto.html       # Formulario de contacto con Formspree + validación JS
├── css/
│   └── styles.css          # Estilos globales: Flexbox, Grid, Media Queries
├── js/
│   └── script.js           # Lógica: Fetch API, carrito, localStorage
├── data/
│   └── productos.json      # Base de datos local (6 productos de Alas de Mártir)
└── assets/                 # Fotos reales del shooting + video + logo SVG
```

---

## ✨ Funcionalidades implementadas

### 1. Base de datos local (`data/productos.json`)
- 6 productos reales de la marca con fotos del shooting oficial.
- Cada objeto tiene: `id`, `nombre`, `categoria`, `precio`, `imagen`, `imagenEspalda` y `descripcion`.

### 2. Renderizado dinámico con `fetch()` (Fase 3)
- Los productos se cargan desde `productos.json` mediante `fetch()` con `async/await`.
- Se genera el HTML de cada card dinámicamente y se inyecta en el DOM.
- Manejo de errores con mensaje accesible (`aria-live="polite"`).

### 3. Carrito de compras interactivo (Fase 4)
- **Agregar** productos desde cada card del catálogo.
- **Carrito lateral** (modal `<aside>`) con overlay accesible.
- **Contador dinámico** en la barra de navegación.
- **Controles de cantidad** (`+` / `−`) por producto.
- **Eliminar** productos individuales o **vaciar** todo el carrito.
- **Cálculo en tiempo real** del total en ARS.
- **Finalizar compra** con banner de confirmación animado (sin `alert()`).

### 4. Persistencia con `localStorage`
- El estado del carrito se guarda con `localStorage.setItem()`.
- Se recupera automáticamente al recargar con `DOMContentLoaded`.

### 5. Formulario de contacto funcional (`pages/contacto.html`)
- Campos: Nombre, Email y Mensaje con validación JS en tiempo real.
- Validación de formato de email con expresión regular.
- Mensajes de error accesibles por campo (`role="alert"`, `aria-live`).
- Envío asincrónico a **Formspree** con `fetch()`.
- Respuesta visual de éxito/error sin recargar la página.

### 6. Diseño responsivo
- **Media Query `max-width: 768px`** (tablets): nav reorganizado, Hero y Lookbook en 1 columna.
- **Media Query `max-width: 480px`** (celulares 320px–480px): tarjetas a ancho completo, reseñas en 1 columna.

### 7. Accesibilidad
- Etiquetas `alt` descriptivas en todas las imágenes.
- `aria-label`, `aria-expanded`, `aria-controls`, `aria-live`, `role="dialog"` y `role="alert"`.
- `:focus-visible` con acento de marca para navegación por teclado.

### 8. Elemento multimedia
- Video del shooting (`assets/musculosa-athletics.mp4`) en la sección Lookbook con controles nativos HTML5, `muted`, `loop`, `playsinline` y `poster`.

---

## 🚀 Cómo ejecutar localmente

> ⚠️ **Importante:** No abrir `index.html` con doble clic. El `fetch()` requiere un servidor HTTP local.

**Con Live Server (VS Code):**
1. Abrí la carpeta `alas-de-martir/` en VS Code.
2. Instalá la extensión **Live Server** de Ritwick Dey (si no la tenés).
3. Clic en **Go Live** en la barra inferior derecha.
4. El sitio se abre en `http://127.0.0.1:5500`.

---

## 📧 Configuración de Formspree

1. Creá una cuenta gratuita en [formspree.io](https://formspree.io).
2. Creá un nuevo formulario y copiá tu endpoint (ej: `https://formspree.io/f/abcd1234`).
3. Reemplazá `YOUR_ENDPOINT` en `pages/contacto.html`:
   ```html
   <form action="https://formspree.io/f/abcd1234" method="POST">
   ```

---

## 👤 Autor

**Juan Martín Martore** · Talento Tech Front-End JS · 2C 2026

---

*Alas de Mártir © 2026 — Indumentaria Urbana Argentina*
