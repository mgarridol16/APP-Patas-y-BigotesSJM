import { recuperarTokenYidDeStorage } from "./services/gestorLoginRegi";

// Punto de acceso que devuelve las instalaciones disponibles para la sesión actual.
const DIRECCION_API_INSTALACIONES = "http://127.0.0.1:8000/api/instalaciones";

// Carga los datos al abrir la página y vuelve a consultarlos cuando se inicia sesión.
document.addEventListener("DOMContentLoaded", cargarInstalaciones);
window.addEventListener("sesion:iniciada", cargarInstalaciones);

async function cargarInstalaciones() {
  // La rejilla es el destino donde se insertarán las tarjetas recibidas del servidor.
  const rejillaInstalaciones = document.querySelector("#rejillaInstalaciones");

  if (!rejillaInstalaciones) {
    console.error("No se encontró la rejilla de instalaciones.");
    return;
  }

  const sesion = recuperarTokenYidDeStorage();
  if (!sesion?.token) {
    // Sin token no se consulta la API y se conservan las tarjetas iniciales.
    return;
  }

  try {
    // El token identifica la sesión y autoriza la consulta a la API.
    const respuesta = await fetch(DIRECCION_API_INSTALACIONES, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${sesion.token}`,
      },
    });

    if (respuesta.status === 401) {
      throw new Error("La sesión no es válida. Inicia sesión de nuevo.");
    }

    if (respuesta.status === 403) {
      throw new Error(
        "Tu usuario no tiene permiso para consultar las instalaciones.",
      );
    }

    if (!respuesta.ok) {
      throw new Error(
        `No se pudieron cargar las instalaciones (HTTP ${respuesta.status}).`,
      );
    }

    // Comprueba la forma de la respuesta antes de usar sus datos para crear elementos.
    const resultado = await respuesta.json();
    if (!resultado || !Array.isArray(resultado.data)) {
      throw new Error("El servidor ha devuelto una respuesta no válida.");
    }

    if (resultado.data.length === 0) {
      rejillaInstalaciones.replaceChildren();
      return;
    }

    // Construye una tarjeta por instalación y sustituye el contenido de ejemplo.
    const tarjetas = resultado.data.map(crearTarjetaInstalacion);
    rejillaInstalaciones.replaceChildren(...tarjetas);
  } catch (error) {
    console.error("Error al cargar las instalaciones:", error);
  }
}

function crearTarjetaInstalacion(instalacion) {
  // Evita mostrar tarjetas si faltan el nombre de zona, el número de animales o la capacidad.
  if (
    !instalacion ||
    typeof instalacion.zona !== "string" ||
    !instalacion.zona.trim()
  ) {
    throw new Error("Una instalación tiene datos incompletos o no válidos.");
  }

  const zona = instalacion.zona.trim();
  const animalesAlojados = convertirEntero(instalacion.animalesAlojados);
  const capacidadMaxima = convertirEntero(instalacion.capacidadMax);

  if (
    animalesAlojados === null ||
    animalesAlojados < 0 ||
    capacidadMaxima === null ||
    capacidadMaxima < 1
  ) {
    throw new Error("Una instalación tiene datos incompletos o no válidos.");
  }

  // Limita el porcentaje al rango visual de la barra y redondea al entero más cercano.
  const porcentaje = Math.min(
    100,
    Math.round((animalesAlojados / capacidadMaxima) * 100),
  );

  // Construye la tarjeta con nodos de texto para mostrar los datos recibidos.
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjetaInstalacion";

  const titulo = document.createElement("h2");
  titulo.textContent = zona;

  const contenido = document.createElement("div");
  contenido.className = "contenidoTarjetaInstalacion";

  const imagen = document.createElement("div");
  imagen.className = "imagenInstalacion";

  const icono = document.createElement("i");
  icono.className = "fa-solid fa-dog";
  imagen.appendChild(icono);

  const datos = document.createElement("div");
  datos.className = "datosInstalacion";

  const campoAnimalesAlojados = crearCampoInstalacion(
    "Animales alojados",
    animalesAlojados,
  );
  const barraProgreso = document.createElement("div");
  barraProgreso.className = "barraProgresoInstalacion";

  const progreso = document.createElement("span");
  progreso.style.width = `${porcentaje}%`;
  barraProgreso.appendChild(progreso);

  const estadoMantenimiento = crearCampoInstalacion(
    "Estado de mantenimiento",
    instalacion.estadoManteniemiento,
  );

  datos.append(campoAnimalesAlojados, barraProgreso, estadoMantenimiento);
  contenido.append(imagen, datos);
  tarjeta.append(titulo, contenido);

  return tarjeta;
}

function crearCampoInstalacion(etiqueta, valor) {
  // Presenta cada dato como etiqueta y valor; usa una raya si el servidor no aporta valor.
  const campo = document.createElement("div");
  campo.className = "campoInstalacion";

  const nombre = document.createElement("span");
  nombre.textContent = etiqueta;

  const contenido = document.createElement("span");
  contenido.textContent =
    valor === null || valor === undefined || valor === ""
      ? "—"
      : String(valor);

  campo.append(nombre, contenido);
  return campo;
}

function convertirEntero(valor) {
  // Acepta números enteros o cadenas numéricas enteras; los demás valores se consideran inválidos.
  if (
    (typeof valor !== "number" &&
      (typeof valor !== "string" || valor.trim() === "")) ||
    !Number.isInteger(Number(valor))
  ) {
    return null;
  }

  return Number(valor);
}
