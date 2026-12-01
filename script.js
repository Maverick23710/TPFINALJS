/* =============================================
   script.js — SekaiFest 2026
   API: AniList (GraphQL). Pública, sin clave.
============================================= */

const API_URL = "https://graphql.anilist.co";
const POR_TANDA = 5;        // personajes por tanda
const PAGINAS_TOP = 2;      // 2 páginas x 50 = 100 personajes
const LIMITE_PAGINA = 50;

// Campos que pedimos de cada personaje
const CAMPOS = "id name { full } image { large } favourites";

let personajes = [];        // top 100 cargado
let tandaActual = 0;        // índice de la tanda (0 a 19)

/* ---------- Referencias al DOM ---------- */
const contenedor = document.getElementById("personajes-contenedor");
const estado = document.getElementById("estado");
const paginacion = document.getElementById("paginacion");
const indicador = document.getElementById("indicador-tanda");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");

/* =============================================
   FUNCIONES REUTILIZABLES DE LA API
============================================= */

// Pausa entre pedidos para no saturar la API
const pausa = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Consume la API (GraphQL): envía una consulta y devuelve los datos o lanza un error claro
async function obtenerDatos(consulta, variables = {}) {
  let respuesta;
  try {
    respuesta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ query: consulta, variables }),
    });
  } catch (e) {
    throw new Error("No se pudo conectar. Revisá tu internet o desactivá bloqueadores de anuncios.");
  }

  if (respuesta.status === 429) throw new Error("Demasiadas solicitudes. Esperá unos segundos y reintentá.");

  const json = await respuesta.json().catch(() => null);
  if (json?.errors?.length) {
    if (json.errors[0].status === 404) throw new Error("No se encontró ese personaje.");
    throw new Error("La API devolvió un error. Reintentá en unos minutos.");
  }
  if (!respuesta.ok || !json) throw new Error(`Error del servidor (${respuesta.status}).`);

  return json.data;
}

// Crea una tarjeta de personaje en el DOM
function crearTarjeta(personaje) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "personaje";

  const img = document.createElement("img");
  img.src = personaje.image?.large || "";
  img.alt = `Imagen de ${personaje.name.full}`;
  img.loading = "lazy";

  const info = document.createElement("div");
  info.className = "personaje-info";

  const nombre = document.createElement("h3");
  nombre.textContent = personaje.name.full;

  const detalle = document.createElement("p");
  detalle.textContent = `ID: ${personaje.id} · ❤ ${personaje.favourites ?? 0}`;

  info.append(nombre, detalle);
  tarjeta.append(img, info);
  return tarjeta;
}

// Dibuja una lista de personajes con forEach
function mostrarPersonajes(lista) {
  contenedor.innerHTML = "";
  lista.forEach((personaje) => contenedor.appendChild(crearTarjeta(personaje)));
}

// Muestra mensajes de carga o error
function mostrarEstado(texto, esError = false) {
  estado.textContent = texto;
  estado.classList.toggle("error", esError);
}

/* =============================================
   TOP 100 + TANDAS DE 5
============================================= */

async function cargarTop100() {
  mostrarEstado("Cargando personajes...");
  paginacion.hidden = true;

  try {
    personajes = [];
    for (let pagina = 1; pagina <= PAGINAS_TOP; pagina++) {
      const datos = await obtenerDatos(
        `query ($pagina: Int, $limite: Int) {
          Page(page: $pagina, perPage: $limite) {
            characters(sort: FAVOURITES_DESC) { ${CAMPOS} }
          }
        }`,
        { pagina, limite: LIMITE_PAGINA }
      );
      personajes.push(...datos.Page.characters);
      mostrarEstado(`Cargando personajes... ${personajes.length}/100`);
      if (pagina < PAGINAS_TOP) await pausa(300);
    }
    mostrarEstado("");
    tandaActual = 0;
    mostrarTanda();
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`, true);
  }
}

function mostrarTanda() {
  const inicio = tandaActual * POR_TANDA;
  mostrarPersonajes(personajes.slice(inicio, inicio + POR_TANDA));

  const totalTandas = Math.ceil(personajes.length / POR_TANDA);
  indicador.textContent = `Tanda ${tandaActual + 1} de ${totalTandas}`;
  btnAnterior.disabled = tandaActual === 0;
  btnSiguiente.disabled = tandaActual === totalTandas - 1;
  paginacion.hidden = false;
}

btnAnterior.addEventListener("click", () => {
  if (tandaActual > 0) {
    tandaActual--;
    mostrarTanda();
  }
});

btnSiguiente.addEventListener("click", () => {
  if ((tandaActual + 1) * POR_TANDA < personajes.length) {
    tandaActual++;
    mostrarTanda();
  }
});

/* =============================================
   BÚSQUEDA POR NOMBRE O ID
============================================= */

async function buscarPersonaje(tipo, texto) {
  paginacion.hidden = true;
  contenedor.innerHTML = "";
  mostrarEstado("Buscando...");

  try {
    if (tipo === "id") {
      const datos = await obtenerDatos(
        `query ($id: Int) { Character(id: $id) { ${CAMPOS} } }`,
        { id: Number(texto) }
      );
      mostrarPersonajes([datos.Character]);
    } else {
      const datos = await obtenerDatos(
        `query ($texto: String, $limite: Int) {
          Page(page: 1, perPage: $limite) {
            characters(search: $texto, sort: FAVOURITES_DESC) { ${CAMPOS} }
          }
        }`,
        { texto, limite: POR_TANDA }
      );
      if (datos.Page.characters.length === 0) {
        mostrarEstado(`No hay resultados para "${texto}".`, true);
        return;
      }
      mostrarPersonajes(datos.Page.characters);
    }
    mostrarEstado("");
  } catch (error) {
    mostrarEstado(`❌ ${error.message}`, true);
  }
}

document.getElementById("form-buscador").addEventListener("submit", (e) => {
  e.preventDefault();
  const tipo = document.getElementById("tipo-busqueda").value;
  const texto = document.getElementById("texto-busqueda").value.trim();

  // Validaciones con condicionales
  if (texto === "") {
    mostrarEstado("Escribí un nombre o un ID para buscar.", true);
    return;
  }
  if (tipo === "id" && !/^\d+$/.test(texto)) {
    mostrarEstado("El ID debe ser un número entero positivo.", true);
    return;
  }
  if (tipo === "nombre" && texto.length < 3) {
    mostrarEstado("El nombre debe tener al menos 3 letras.", true);
    return;
  }

  buscarPersonaje(tipo, texto);
});

document.getElementById("btn-reset").addEventListener("click", () => {
  document.getElementById("texto-busqueda").value = "";
  mostrarEstado("");
  if (personajes.length > 0) mostrarTanda();
  else cargarTop100();
});

/* =============================================
   FORMULARIO CON VALIDACIÓN
============================================= */

const formRegistro = document.getElementById("form-registro");
const mensajeExito = document.getElementById("mensaje-exito");

function marcarError(idCampo, mensaje) {
  document.getElementById(`error-${idCampo}`).textContent = mensaje;
  document.getElementById(idCampo).classList.toggle("invalido", mensaje !== "");
  return mensaje === "";   // true si es válido
}

function validarFormulario() {
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const instagram = document.getElementById("instagram").value.trim();

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const regexInstagram = /^@?[A-Za-z0-9._]{1,30}$/;

  let errorNombre = "";
  if (nombre === "") errorNombre = "El nombre es obligatorio.";
  else if (nombre.length < 3) errorNombre = "Mínimo 3 caracteres.";

  let errorCorreo = "";
  if (correo === "") errorCorreo = "El correo es obligatorio.";
  else if (!regexCorreo.test(correo)) errorCorreo = "Formato inválido. Ej: usuario@dominio.com";

  let errorInstagram = "";
  if (instagram === "") errorInstagram = "El Instagram es obligatorio.";
  else if (!regexInstagram.test(instagram)) errorInstagram = "Usuario inválido. Solo letras, números, punto y guion bajo.";

  // Se ejecutan las tres para mostrar todos los errores a la vez
  const resultados = [
    marcarError("nombre", errorNombre),
    marcarError("correo", errorCorreo),
    marcarError("instagram", errorInstagram),
  ];
  return resultados.every(Boolean);
}

formRegistro.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validarFormulario()) return;

  formRegistro.reset();
  mensajeExito.hidden = false;
  setTimeout(() => { mensajeExito.hidden = true; }, 4000);
});

/* =============================================
   INTERACTIVIDAD: MENÚ, VOLVER ARRIBA, AÑO
============================================= */

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menu-btn");

menuBtn.addEventListener("click", () => {
  const abierto = menu.classList.toggle("abierto");
  menuBtn.setAttribute("aria-expanded", abierto);
  menuBtn.textContent = abierto ? "✕" : "☰";
});

// Cierra el menú al elegir una opción
menu.querySelectorAll("a").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    menu.classList.remove("abierto");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

document.getElementById("btn-subir").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("anio").textContent = new Date().getFullYear();

/* ---------- Inicio ---------- */
cargarTop100();
