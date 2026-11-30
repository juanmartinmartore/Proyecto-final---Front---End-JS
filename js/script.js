/* =========================================================
   ALAS DE MÁRTIR — script.js
   Fase 3: Fetch API + Renderizado dinámico de productos
   Fase 4: Carrito de compras con localStorage
   ========================================================= */

/* =========================================================
   CONSTANTES Y ESTADO GLOBAL
   ========================================================= */
const STORAGE_KEY = 'alas-de-martir-carrito';

// Estado del carrito: se inicializa desde localStorage (Fase 4)
let carrito = cargarCarritoDesdeStorage();

/* =========================================================
   INICIO: Esperar a que el DOM esté listo
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  cargarProductos();
  renderizarCarrito();
  actualizarContadorCarrito();
  inicializarCarritoUI();
});

/* =========================================================
   FASE 3: FETCH API — Carga y renderizado de productos
   ========================================================= */

/**
 * Obtiene los productos del JSON local mediante fetch()
 * y los inyecta en el DOM.
 */
async function cargarProductos() {
  const contenedor = document.getElementById('productos-container');
  const estado = document.getElementById('productos-estado');

  try {
    // Ruta relativa compatible con GitHub Pages y Live Server
    const response = await fetch('data/productos.json');

    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    const productos = await response.json();

    // Ocultar mensaje de carga
    estado.style.display = 'none';

    // Renderizar cada producto en el contenedor Flexbox
    productos.forEach(producto => {
      const card = crearCardProducto(producto);
      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error('Error al cargar productos:', error);
    estado.textContent = '⚠️ No se pudieron cargar los productos. Intentá recargar la página.';
    estado.classList.add('error');
  }
}

/**
 * Crea y retorna el elemento DOM de una card de producto.
 * @param {Object} producto - Objeto del JSON con id, nombre, categoria, precio, imagen, descripcion
 * @returns {HTMLElement}
 */
function crearCardProducto(producto) {
  const precioFormateado = producto.precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  const article = document.createElement('article');
  article.classList.add('producto-card');
  article.setAttribute('data-id', producto.id);

  article.innerHTML = `
    <div class="producto-img-wrap">
      <img
        src="${producto.imagen}"
        alt="Prenda de Alas de Mártir: ${producto.nombre}"
        class="producto-img"
        loading="lazy"
      >
      <span class="producto-categoria">${producto.categoria}</span>
    </div>
    <div class="producto-body">
      <h3 class="producto-titulo">${producto.nombre}</h3>
      <p class="producto-descripcion">${producto.descripcion}</p>
      <div class="producto-footer">
        <span class="producto-precio">${precioFormateado}</span>
        <button
          type="button"
          class="btn-add-cart"
          aria-label="Agregar ${producto.nombre} al carrito"
          data-id="${producto.id}"
        >
          + Agregar
        </button>
      </div>
    </div>
  `;

  // Adjuntar evento al botón "Agregar al carrito"
  const btn = article.querySelector('.btn-add-cart');
  btn.addEventListener('click', () => agregarAlCarrito(producto));

  return article;
}

/* =========================================================
   FASE 4: CARRITO DE COMPRAS CON LOCALSTORAGE
   ========================================================= */

/**
 * Inicializa los listeners de la UI del carrito:
 * botón de abrir/cerrar, overlay, vaciar y finalizar compra.
 */
function inicializarCarritoUI() {
  document.getElementById('cart-btn').addEventListener('click', abrirCarrito);
  document.getElementById('close-cart').addEventListener('click', cerrarCarrito);
  document.getElementById('cart-overlay').addEventListener('click', cerrarCarrito);
  document.getElementById('clear-cart').addEventListener('click', vaciarCarrito);
  document.getElementById('checkout-btn').addEventListener('click', finalizarCompra);
}

/**
 * Agrega un producto al carrito. Si ya existe, incrementa la cantidad.
 * @param {Object} producto
 */
function agregarAlCarrito(producto) {
  const itemExistente = carrito.find(item => item.id === producto.id);

  if (itemExistente) {
    itemExistente.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarritoEnStorage();
  renderizarCarrito();
  actualizarContadorCarrito();
  mostrarFeedback(`✓ "${producto.nombre}" agregado al carrito`);
  abrirCarrito();
}

/**
 * Elimina un producto del carrito por su id.
 * @param {number} id
 */
function eliminarDelCarrito(id) {
  carrito = carrito.filter(item => item.id !== id);
  guardarCarritoEnStorage();
  renderizarCarrito();
  actualizarContadorCarrito();
}

/**
 * Modifica la cantidad de un producto. Si llega a 0, lo elimina.
 * @param {number} id
 * @param {number} delta - +1 para sumar, -1 para restar
 */
function cambiarCantidad(id, delta) {
  const item = carrito.find(item => item.id === id);
  if (!item) return;

  item.cantidad += delta;

  if (item.cantidad <= 0) {
    eliminarDelCarrito(id);
  } else {
    guardarCarritoEnStorage();
    renderizarCarrito();
    actualizarContadorCarrito();
  }
}

/**
 * Vacía completamente el carrito.
 */
function vaciarCarrito() {
  if (carrito.length === 0) return;
  carrito = [];
  guardarCarritoEnStorage();
  renderizarCarrito();
  actualizarContadorCarrito();
}

/**
 * Simula la finalización de la compra.
 */
function finalizarCompra() {
  if (carrito.length === 0) {
    mostrarFeedback('⚠️ Tu carrito está vacío.', 'error');
    return;
  }

  const total = calcularTotal().toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  });

  vaciarCarrito();
  cerrarCarrito();

  // Mensaje de confirmación visual (sin alert())
  mostrarConfirmacionCompra(total);
}

/* =========================================================
   RENDERIZADO DEL CARRITO EN EL DOM
   ========================================================= */

/**
 * Renderiza todos los items del carrito en el modal.
 */
function renderizarCarrito() {
  const contenedor = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');

  contenedor.innerHTML = '';

  if (carrito.length === 0) {
    contenedor.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
    totalEl.textContent = '$0';
    return;
  }

  carrito.forEach(item => {
    const itemEl = crearItemCarrito(item);
    contenedor.appendChild(itemEl);
  });

  const total = calcularTotal();
  totalEl.textContent = total.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  });
}

/**
 * Crea y retorna el elemento DOM de un item del carrito.
 * @param {Object} item - Producto del carrito con cantidad
 * @returns {HTMLElement}
 */
function crearItemCarrito(item) {
  const precioUnitario = item.precio.toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  });
  const subtotal = (item.precio * item.cantidad).toLocaleString('es-AR', {
    style: 'currency',
    currency: 'ARS',
    minimumFractionDigits: 0
  });

  const div = document.createElement('div');
  div.classList.add('cart-item');
  div.setAttribute('data-id', item.id);

  div.innerHTML = `
    <img
      src="${item.imagen}"
      alt="${item.nombre}"
      class="cart-item-img"
      loading="lazy"
    >
    <div class="cart-item-info">
      <p class="cart-item-title">${item.nombre}</p>
      <p class="cart-item-price">${precioUnitario} c/u · <strong>${subtotal}</strong></p>
      <div class="cart-item-controls">
        <div class="qty-controls" role="group" aria-label="Cantidad de ${item.nombre}">
          <button type="button" class="qty-btn" aria-label="Reducir cantidad" data-delta="-1" data-id="${item.id}">−</button>
          <span aria-live="polite">${item.cantidad}</span>
          <button type="button" class="qty-btn" aria-label="Aumentar cantidad" data-delta="1" data-id="${item.id}">+</button>
        </div>
        <button type="button" class="remove-item-btn" data-id="${item.id}" aria-label="Eliminar ${item.nombre} del carrito">
          Eliminar
        </button>
      </div>
    </div>
  `;

  // Eventos de cantidad y eliminación
  div.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      cambiarCantidad(Number(btn.dataset.id), Number(btn.dataset.delta));
    });
  });

  div.querySelector('.remove-item-btn').addEventListener('click', () => {
    eliminarDelCarrito(Number(item.id));
  });

  return div;
}

/* =========================================================
   HELPERS: UI, TOTAL, STORAGE
   ========================================================= */

function calcularTotal() {
  return carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
}

function actualizarContadorCarrito() {
  const total = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  document.getElementById('cart-count').textContent = total;
}

function abrirCarrito() {
  const modal = document.getElementById('cart-modal');
  const overlay = document.getElementById('cart-overlay');
  const btn = document.getElementById('cart-btn');
  modal.hidden = false;
  overlay.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
}

function cerrarCarrito() {
  const modal = document.getElementById('cart-modal');
  const overlay = document.getElementById('cart-overlay');
  const btn = document.getElementById('cart-btn');
  modal.hidden = true;
  overlay.hidden = true;
  btn.setAttribute('aria-expanded', 'false');
}

function mostrarFeedback(mensaje, tipo = 'success') {
  const el = document.getElementById('cart-feedback');
  el.textContent = mensaje;
  el.style.color = tipo === 'error' ? 'var(--danger)' : 'var(--success)';
  setTimeout(() => { el.textContent = ''; }, 3000);
}

function mostrarConfirmacionCompra(total) {
  // Crear banner de confirmación sin usar alert()
  const banner = document.createElement('div');
  banner.classList.add('compra-confirmada');
  banner.setAttribute('role', 'status');
  banner.setAttribute('aria-live', 'polite');
  banner.innerHTML = `
    <span class="compra-icono">🎉</span>
    <div>
      <strong>¡Compra confirmada!</strong>
      <p>Tu pedido por <strong>${total}</strong> fue procesado. Te contactaremos pronto.</p>
    </div>
    <button type="button" class="compra-cerrar" aria-label="Cerrar confirmación">&times;</button>
  `;
  document.body.appendChild(banner);
  banner.querySelector('.compra-cerrar').addEventListener('click', () => banner.remove());
  setTimeout(() => banner?.remove(), 6000);
}

/* =========================================================
   LOCALSTORAGE
   ========================================================= */

function guardarCarritoEnStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

function cargarCarritoDesdeStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}