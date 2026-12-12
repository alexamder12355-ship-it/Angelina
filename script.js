/* ============================================================
   Anyelina Clothing — Interacciones de la página
   Catálogo, filtros por categoría, búsqueda y WhatsApp
   ============================================================ */

"use strict";

document.documentElement.classList.add("js");

/* 1. Datos de la tienda */
const WHATSAPP_NUMERO = "18099898070";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 2. Catálogo de productos (edita aquí nombres, precios, imágenes y descripciones) */
/* Cambia la ruta de "imagen" por la foto real del producto en assets/ cuando esté disponible. */
const productos = [
  {
    nombre: "Conjunto Turquesa",
    categoria: "Mujer",
    precio: 2450,
    imagen: "assets/producto-aqua.jpg",
    descripcion: "Dos piezas en tejido texturizado con detalles de flecos y amarre."
  },
  {
    nombre: "Conjunto Coral",
    categoria: "Mujer",
    precio: 1950,
    imagen: "assets/producto-coral.jpg",
    descripcion: "Conjunto fresco de top y short con abertura frontal."
  },
  {
    nombre: "Camisa Tropical",
    categoria: "Hombre",
    precio: 1450,
    imagen: "assets/producto-tropical.jpg",
    descripcion: "Camisa de manga corta con estampado de palmas en azul y blanco."
  },
  {
    nombre: "Camisa Vino",
    categoria: "Hombre",
    precio: 1350,
    imagen: "assets/producto-vino.jpg",
    descripcion: "Camisa de corte ajustado en tono vino con textura ligera y botones frontales."
  },
  {
    nombre: "Tenis Blanco",
    categoria: "Calzado",
    precio: 3200,
    imagen: "assets/producto-blanc.jpg",
    descripcion: "Tenis de suela gruesa en blanco, cómodos para el día a día."
  },
  {
    nombre: "Tenis Arena",
    categoria: "Calzado",
    precio: 2900,
    imagen: "assets/producto-foam.jpg",
    descripcion: "Diseño moderno de silueta amplia en tono arena."
  },
  {
    nombre: "Cartera Celeste",
    categoria: "Carteras y Accesorios",
    precio: 2250,
    imagen: "assets/producto-cartera.jpg",
    descripcion: "Bolso azul con acabado acolchado, asa de mano y detalle de pompón."
  },
  {
    nombre: "Gafas de Sol",
    categoria: "Carteras y Accesorios",
    precio: 950,
    imagen: "assets/producto-gafas.jpg",
    descripcion: "Gafas de sol con monturas de tendencia y protección UV."
  },
  {
    nombre: "Perfume Dorado",
    categoria: "Perfumes",
    precio: 2800,
    imagen: "assets/producto-gold.jpg",
    descripcion: "Fragancia amaderada y envolvente para ocasiones especiales."
  },
  {
    nombre: "Perfume 212 Hombre",
    categoria: "Perfumes",
    precio: 3400,
    imagen: "assets/producto-212.jpg",
    descripcion: "Aroma fresco y seductor para el caballero moderno."
  }
];

/* 3. Referencias del documento */
const grid = document.getElementById("productos-grid");
const contador = document.getElementById("contador-productos");
const sinResultados = document.getElementById("sin-resultados");
const buscador = document.getElementById("buscador");
const limpiarBusqueda = document.getElementById("limpiar-busqueda");
const formBusqueda = document.getElementById("form-busqueda");
const header = document.querySelector(".site-header");
const botonBusqueda = document.getElementById("abrir-busqueda");
const botonMenu = document.getElementById("abrir-menu");
const botonesCategoria = document.querySelectorAll("[data-category]");
const botonReiniciar = document.getElementById("reiniciar-filtros");
const seccionProductos = document.getElementById("productos");

let categoriaActiva = "Todos";
let terminoBusqueda = "";

/* 4. Utilidades */
const formatoPrecio = new Intl.NumberFormat("es-DO", {
  maximumFractionDigits: 0
});

function precioTexto(valor) {
  return `RD$${formatoPrecio.format(valor)}`;
}

function normalizar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function enlaceWhatsApp(mensaje) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

function irAProductos() {
  seccionProductos.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start"
  });
}

/* 5. Dibujar las tarjetas de producto */
function tarjetaProducto(producto) {
  const mensaje = `Hola, Anyelina Clothing 👋 Me interesa "${producto.nombre}" (${precioTexto(producto.precio)}). ¿Está disponible?`;
  const enlace = enlaceWhatsApp(mensaje);

  return `
    <article class="product-card">
      <div class="product-card__media">
        <img
          src="${producto.imagen}"
          alt="${producto.nombre} de la categoría ${producto.categoria}"
          width="700"
          height="875"
        >
        <span class="product-card__category">${producto.categoria}</span>
      </div>
      <div class="product-card__body">
        <h3 class="product-card__name">${producto.nombre}</h3>
        <p class="product-card__desc">${producto.descripcion}</p>
        <p class="product-card__price">${precioTexto(producto.precio)}</p>
        <a
          class="btn btn--wa"
          href="${enlace}"
          target="_blank"
          rel="noopener"
          aria-label="Pedir ${producto.nombre} por WhatsApp"
        >
          <svg class="icon" aria-hidden="true"><use href="#i-wa"></use></svg>
          <span>Pedir por WhatsApp</span>
        </a>
      </div>
    </article>
  `;
}

function renderizarProductos() {
  const busqueda = normalizar(terminoBusqueda);

  const filtrados = productos.filter((producto) => {
    const coincideCategoria =
      categoriaActiva === "Todos" || producto.categoria === categoriaActiva;
    const coincideNombre = normalizar(producto.nombre).includes(busqueda);
    return coincideCategoria && coincideNombre;
  });

  grid.innerHTML = filtrados.map(tarjetaProducto).join("");
  grid.hidden = filtrados.length === 0;
  sinResultados.hidden = filtrados.length !== 0;

  contador.textContent = `${filtrados.length} ${
    filtrados.length === 1 ? "producto" : "productos"
  }`;
}

/* 6. Filtros y estados activos */
function actualizarBotonesCategoria() {
  botonesCategoria.forEach((boton) => {
    const esFiltro = boton.classList.contains("filter");
    const esMenu = boton.classList.contains("nav__link");
    const activo = boton.dataset.category === categoriaActiva;

    if (esFiltro) {
      boton.classList.toggle("is-active", activo);
      boton.setAttribute("aria-pressed", String(activo));
    }

    if (esMenu) {
      boton.classList.toggle("is-active", activo);
      boton.setAttribute("aria-pressed", String(activo));
    }
  });
}

function seleccionarCategoria(categoria) {
  categoriaActiva = categoria;
  actualizarBotonesCategoria();
  renderizarProductos();
}

/* 7. Buscador en tiempo real */
function buscar() {
  terminoBusqueda = buscador.value;
  limpiarBusqueda.hidden = terminoBusqueda.length === 0;
  renderizarProductos();
}

function limpiarBuscador() {
  buscador.value = "";
  buscador.focus();
  buscar();
}

/* 8. Menú y buscador móvil */
function abrirMenu(abrir) {
  header.classList.toggle("is-menu-open", abrir);
  botonMenu.setAttribute("aria-expanded", String(abrir));

  if (abrir) {
    abrirBuscador(false);
  }
}

function abrirBuscador(abrir) {
  header.classList.toggle("is-search-open", abrir);
  botonBusqueda.setAttribute("aria-expanded", String(abrir));

  if (abrir) {
    abrirMenu(false);
    window.setTimeout(() => buscador.focus(), 80);
  }
}

/* 9. Eventos */
document.addEventListener("click", (evento) => {
  const boton = evento.target.closest("[data-category]");

  if (!boton) {
    return;
  }

  seleccionarCategoria(boton.dataset.category);

  if (boton.dataset.scroll === "true") {
    abrirMenu(false);
    abrirBuscador(false);
    irAProductos();
  }
});

botonMenu.addEventListener("click", () => {
  abrirMenu(!header.classList.contains("is-menu-open"));
});

botonBusqueda.addEventListener("click", () => {
  abrirBuscador(!header.classList.contains("is-search-open"));
});

buscador.addEventListener("input", buscar);

buscador.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") {
    evento.preventDefault();
    abrirBuscador(false);
    irAProductos();
  }
});

formBusqueda.addEventListener("submit", (evento) => {
  evento.preventDefault();
  abrirBuscador(false);
  irAProductos();
});

limpiarBusqueda.addEventListener("click", limpiarBuscador);

botonReiniciar.addEventListener("click", () => {
  buscador.value = "";
  terminoBusqueda = "";
  limpiarBusqueda.hidden = true;
  seleccionarCategoria("Todos");
  irAProductos();
  buscador.focus();
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    abrirMenu(false);
    abrirBuscador(false);
  }
});

document.addEventListener("click", (evento) => {
  if (!header.contains(evento.target)) {
    abrirMenu(false);
    abrirBuscador(false);
  }
});

/* Sombra del encabezado al hacer scroll */
function revisarScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", revisarScroll, { passive: true });

/* 10. Animación suave de aparición */
function prepararAnimacion() {
  const elementos = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elementos.forEach((elemento) => elemento.classList.add("is-visible"));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("is-visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}

/* 11. Inicio */
document.getElementById("anio").textContent = new Date().getFullYear();
actualizarBotonesCategoria();
renderizarProductos();
revisarScroll();
prepararAnimacion();
