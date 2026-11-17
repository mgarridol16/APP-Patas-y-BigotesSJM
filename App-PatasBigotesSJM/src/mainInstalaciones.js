import { recuperarTokenYidDeStorage } from "./services/gestorLoginRegi";
import { cambiarMenuAUserLogueado } from "./ui/mostrarUI";

const DIRECCION_API_INSTALACIONES = "http://127.0.0.1:8000/api/instalaciones";
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");
const contenidoPrincipalInicial = contenedorPrincipal
  ? Array.from(contenedorPrincipal.childNodes, (nodo) => nodo.cloneNode(true))
  : [];

const elementos = {
  rejilla: document.querySelector("#rejillaInstalaciones"),
  botonAbrirAlta: document.querySelector("#btnAbrirFormularioInstalacion"),
  botonAnadirPerro: document.querySelector("#btnAnadirPerro"),
  modalAlta: document.querySelector("#modalCrearInstalacion"),
  formularioAlta: document.querySelector("#formCrearInstalacion"),
  botonCancelarAlta: document.querySelector("#btnCancelarInstalacion"),
  mensajeErrorAlta: document.querySelector("#mensajeErrorInstalacion"),
  modalEdicion: document.querySelector("#modalEditarInstalacion"),
  formularioEdicion: document.querySelector("#formEditarInstalacion"),
  botonCancelarEdicion: document.querySelector("#btnCancelarEdicionInstalacion"),
  botonEliminar: document.querySelector("#btnEliminarInstalacion"),
  mensajeErrorEdicion: document.querySelector("#mensajeErrorEditarInstalacion"),
};

let sesionActual = recuperarTokenYidDeStorage();
let administradorConfirmadoPorApi = false;
let versionSesion = 0;

document.addEventListener("DOMContentLoaded", iniciarPagina);
window.addEventListener("sesion:iniciada", iniciarSesion);
window.addEventListener("sesion:cerrada", cerrarSesion);

function iniciarPagina() {
  if (!estanDisponiblesLosElementos()) {
    console.error("No se encontraron los elementos necesarios de instalaciones.");
    return;
  }

  configurarEventos();
  actualizarControles();
  cargarInstalaciones();
}

function estanDisponiblesLosElementos() {
  return Boolean(
    elementos.rejilla &&
      elementos.botonAbrirAlta &&
      elementos.botonAnadirPerro &&
      elementos.modalAlta &&
      elementos.formularioAlta &&
      elementos.botonCancelarAlta &&
      elementos.mensajeErrorAlta &&
      elementos.modalEdicion &&
      elementos.formularioEdicion &&
      elementos.botonCancelarEdicion &&
      elementos.botonEliminar &&
      elementos.mensajeErrorEdicion,
  );
}

function configurarEventos() {
  elementos.botonAbrirAlta.addEventListener("click", abrirFormularioAlta);

  elementos.botonCancelarAlta.addEventListener("click", () => {
    elementos.modalAlta.close();
  });

  elementos.formularioAlta.addEventListener("submit", crearInstalacion);
  elementos.botonCancelarEdicion.addEventListener("click", () => {
    elementos.modalEdicion.close();
  });
  elementos.botonEliminar.addEventListener("click", eliminarInstalacion);
  elementos.formularioEdicion.addEventListener("submit", actualizarInstalacion);
}

function abrirFormularioAlta() {
  mostrarError(elementos.mensajeErrorAlta, "");
  elementos.modalAlta.showModal();
}

function iniciarSesion() {
  versionSesion++;
  sesionActual = recuperarTokenYidDeStorage();
  administradorConfirmadoPorApi = false;

  if (!document.querySelector("#rejillaInstalaciones")) {
    if (!restaurarContenidoPrincipal()) {
      return;
    }
  }

  actualizarControles();
  cargarInstalaciones();
}

function cerrarSesion() {
  versionSesion++;
  sesionActual = null;
  administradorConfirmadoPorApi = false;
  actualizarControles();

  if (elementos.modalAlta.open) {
    elementos.modalAlta.close();
  }

  if (elementos.modalEdicion.open) {
    elementos.modalEdicion.close();
  }

  elementos.formularioAlta.reset();
  elementos.formularioEdicion.reset();
  if (!restaurarContenidoPrincipal()) {
    return;
  }
  actualizarControles();
}

function restaurarContenidoPrincipal() {
  if (!contenedorPrincipal) {
    console.error("No se encontró el contenido principal de instalaciones.");
    return false;
  }

  contenedorPrincipal.replaceChildren(
    ...contenidoPrincipalInicial.map((nodo) => nodo.cloneNode(true)),
  );
  elementos.rejilla = document.querySelector("#rejillaInstalaciones");
  elementos.botonAbrirAlta = document.querySelector(
    "#btnAbrirFormularioInstalacion",
  );
  elementos.botonAnadirPerro = document.querySelector("#btnAnadirPerro");

  if (!elementos.rejilla || !elementos.botonAbrirAlta || !elementos.botonAnadirPerro) {
    console.error("No se pudo restaurar la página de instalaciones.");
    return false;
  }

  elementos.botonAbrirAlta.addEventListener("click", abrirFormularioAlta);
  return true;
}

function actualizarControles() {
  const ocultar = !esAdministrador();
  elementos.botonAbrirAlta.classList.toggle("oculto", ocultar);
  elementos.botonAnadirPerro.classList.toggle("oculto", ocultar);
}

async function cargarInstalaciones() {
  if (!sesionActual || !sesionActual.token) {
    return;
  }

  const versionPeticion = versionSesion;
  const token = sesionActual.token;

  try {
    const resultado = await solicitarApi(
      DIRECCION_API_INSTALACIONES,
      "GET",
      token,
    );

    if (versionPeticion !== versionSesion) {
      return;
    }

    if (!resultado || !Array.isArray(resultado.data)) {
      throw new Error("El servidor ha devuelto una lista de instalaciones no válida.");
    }

    administradorConfirmadoPorApi = true;
    cambiarMenuAUserLogueado();
    actualizarControles();
    const tarjetas = resultado.data.map(crearTarjetaInstalacion);
    elementos.rejilla.replaceChildren(...tarjetas);
  } catch (error) {
    if (versionPeticion !== versionSesion) {
      return;
    }

    administradorConfirmadoPorApi = false;
    if (error.status === 403) {
      cambiarMenuAUserLogueado();
    }
    actualizarControles();
    console.error("Error al cargar las instalaciones:", error);
  }
}

async function crearInstalacion(evento) {
  evento.preventDefault();
  mostrarError(elementos.mensajeErrorAlta, "");

  if (!esAdministrador()) {
    mostrarError(
      elementos.mensajeErrorAlta,
      "Solo una cuenta administradora puede crear instalaciones.",
    );
    return;
  }

  const formulario = evento.currentTarget;
  const botonGuardar = formulario.querySelector('[type="submit"]');
  const datos = new FormData(formulario);
  const instalacion = {
    zona: datos.get("zona").trim(),
    capacidadMax: Number(datos.get("capacidadMax")),
    animalesAlojados: Number(datos.get("animalesAlojados")),
  };
  const observaciones = datos.get("observaciones").trim();

  if (observaciones !== "") {
    instalacion.observaciones = observaciones;
  }

  botonGuardar.disabled = true;

  try {
    await solicitarApi(
      DIRECCION_API_INSTALACIONES,
      "POST",
      sesionActual.token,
      instalacion,
    );

    formulario.reset();
    formulario.elements.namedItem("capacidadMax").value = "1";
    formulario.elements.namedItem("animalesAlojados").value = "0";
    elementos.modalAlta.close();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al crear la instalación:", error);
    mostrarError(elementos.mensajeErrorAlta, error.message);
  } finally {
    botonGuardar.disabled = false;
  }
}

function abrirFormularioEdicion(instalacion) {
  const formulario = elementos.formularioEdicion;
  const campos = formulario.elements;

  campos.namedItem("id").value = instalacion.id;
  campos.namedItem("zona").value = instalacion.zona;
  campos.namedItem("capacidadMax").value = instalacion.capacidadMax;
  campos.namedItem("animalesAlojados").value = instalacion.animalesAlojados;
  campos.namedItem("activa").value = String(instalacion.activa !== false);
  campos.namedItem("estadoLimpieza").value = instalacion.estadoLimpieza || "";
  campos.namedItem("estadoManteniemiento").value =
    instalacion.estadoManteniemiento || "";
  campos.namedItem("observaciones").value = instalacion.observaciones || "";
  campos.namedItem("fechaUltimaLimpieza").value =
    instalacion.fechaUltimaLimpieza || "";
  campos.namedItem("fechaProximaLimpieza").value =
    instalacion.fechaProximaLimpieza || "";

  mostrarError(elementos.mensajeErrorEdicion, "");
  elementos.modalEdicion.showModal();
}

async function actualizarInstalacion(evento) {
  evento.preventDefault();
  mostrarError(elementos.mensajeErrorEdicion, "");

  if (!esAdministrador()) {
    mostrarError(
      elementos.mensajeErrorEdicion,
      "Solo una cuenta administradora puede editar instalaciones.",
    );
    return;
  }

  const formulario = evento.currentTarget;
  const botonGuardar = formulario.querySelector('[type="submit"]');
  const datos = new FormData(formulario);
  const id = datos.get("id");
  const instalacion = {
    zona: datos.get("zona").trim(),
    capacidadMax: Number(datos.get("capacidadMax")),
    animalesAlojados: Number(datos.get("animalesAlojados")),
    activa: datos.get("activa") === "true",
    estadoLimpieza: datos.get("estadoLimpieza").trim() || null,
    estadoManteniemiento: datos.get("estadoManteniemiento").trim() || null,
    observaciones: datos.get("observaciones").trim() || null,
    fechaUltimaLimpieza: datos.get("fechaUltimaLimpieza") || null,
    fechaProximaLimpieza: datos.get("fechaProximaLimpieza") || null,
  };

  botonGuardar.disabled = true;

  try {
    await solicitarApi(
      `${DIRECCION_API_INSTALACIONES}/${id}`,
      "PATCH",
      sesionActual.token,
      instalacion,
    );

    elementos.modalEdicion.close();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al editar la instalación:", error);
    mostrarError(elementos.mensajeErrorEdicion, error.message);
  } finally {
    botonGuardar.disabled = false;
  }
}

async function eliminarInstalacion() {
  mostrarError(elementos.mensajeErrorEdicion, "");

  if (!esAdministrador()) {
    mostrarError(
      elementos.mensajeErrorEdicion,
      "Solo una cuenta administradora puede borrar instalaciones.",
    );
    return;
  }

  const campos = elementos.formularioEdicion.elements;
  const id = campos.namedItem("id").value;
  const zona = campos.namedItem("zona").value;

  if (
    !window.confirm(
      `¿Seguro que quieres borrar la instalación "${zona}"? Esta acción no se puede deshacer.`,
    )
  ) {
    return;
  }

  const boton = elementos.botonEliminar;
  boton.disabled = true;

  try {
    await solicitarApi(
      `${DIRECCION_API_INSTALACIONES}/${id}`,
      "DELETE",
      sesionActual.token,
    );

    elementos.modalEdicion.close();
    elementos.formularioEdicion.reset();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al borrar la instalación:", error);
    mostrarError(elementos.mensajeErrorEdicion, error.message);
  } finally {
    boton.disabled = false;
  }
}

async function solicitarApi(url, metodo, token, datos) {
  const opciones = {
    method: metodo,
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  if (datos !== undefined) {
    opciones.headers["Content-Type"] = "application/json";
    opciones.body = JSON.stringify(datos);
  }

  const respuesta = await fetch(url, opciones);
  const resultado = await leerRespuestaJson(respuesta);

  if (!respuesta.ok) {
    const error = crearErrorApi(respuesta.status, resultado);
    error.status = respuesta.status;
    throw error;
  }

  return resultado;
}

async function leerRespuestaJson(respuesta) {
  try {
    return await respuesta.json();
  } catch {
    throw new Error("El servidor ha devuelto una respuesta JSON no válida.");
  }
}

function crearErrorApi(estado, resultado) {
  if (estado === 401) {
    return new Error("La sesión ha caducado. Inicia sesión de nuevo.");
  }

  if (estado === 403) {
    return new Error("No tienes permiso para gestionar las instalaciones.");
  }

  const errores =
    resultado !== null && typeof resultado === "object"
      ? resultado.errors
      : null;

  if (estado === 422 && errores && typeof errores === "object") {
    const mensajes = [];

    for (const campo in errores) {
      if (Array.isArray(errores[campo])) {
        mensajes.push(...errores[campo]);
      }
    }

    return new Error(mensajes.join(" ") || "Revisa los datos introducidos.");
  }

  return new Error(
    resultado !== null && typeof resultado.message === "string"
      ? resultado.message
      : `La petición ha fallado (HTTP ${estado}).`,
  );
}

function esAdministrador() {
  return (
    sesionActual !== null &&
    typeof sesionActual.token === "string" &&
    sesionActual.token !== "" &&
    administradorConfirmadoPorApi
  );
}

function mostrarError(elemento, mensaje) {
  elemento.textContent = mensaje;
  elemento.hidden = mensaje === "";
}

function crearTarjetaInstalacion(instalacion) {
  validarInstalacion(instalacion);

  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjetaInstalacion";

  if (instalacion.activa === false) {
    tarjeta.classList.add("tarjetaInstalacionInactiva");
  }

  const titulo = document.createElement("h2");
  titulo.textContent = instalacion.zona.trim();

  const contenido = document.createElement("div");
  contenido.className = "contenidoTarjetaInstalacion";

  const imagen = document.createElement("div");
  imagen.className = "imagenInstalacion";

  const icono = document.createElement("i");
  icono.className = "fa-solid fa-dog";
  imagen.appendChild(icono);

  const datos = document.createElement("div");
  datos.className = "datosInstalacion";

  const animalesAlojados = convertirEntero(instalacion.animalesAlojados);
  const capacidadMaxima = convertirEntero(instalacion.capacidadMax);
  const porcentaje = Math.min(
    100,
    Math.round((animalesAlojados / capacidadMaxima) * 100),
  );

  const barraProgreso = document.createElement("div");
  barraProgreso.className = "barraProgresoInstalacion";

  const progreso = document.createElement("span");
  progreso.style.width = `${porcentaje}%`;
  barraProgreso.appendChild(progreso);

  datos.append(
    crearCampoInstalacion("Animales alojados", animalesAlojados),
    barraProgreso,
    crearCampoInstalacion(
      "Estado de mantenimiento",
      instalacion.estadoManteniemiento,
    ),
    crearCampoInstalacion(
      "Estado de la instalación",
      instalacion.activa === false ? "Desactivada" : "Activa",
    ),
  );

  contenido.append(imagen, datos);
  tarjeta.append(titulo, contenido);

  if (esAdministrador()) {
    const acciones = document.createElement("div");
    acciones.className = "accionesTarjetaInstalacion";

    const botonEditar = document.createElement("button");
    botonEditar.type = "button";
    botonEditar.className = "btnEditarInstalacion";

    const iconoEditar = document.createElement("i");
    iconoEditar.className = "fa-solid fa-pen";
    botonEditar.append(iconoEditar, document.createTextNode(" Editar"));
    botonEditar.addEventListener("click", () => {
      abrirFormularioEdicion(instalacion);
    });

    acciones.appendChild(botonEditar);
    tarjeta.appendChild(acciones);
  }

  return tarjeta;
}

function validarInstalacion(instalacion) {
  if (
    instalacion === null ||
    typeof instalacion !== "object" ||
    Array.isArray(instalacion) ||
    typeof instalacion.zona !== "string" ||
    instalacion.zona.trim() === ""
  ) {
    throw new Error("Una instalación tiene datos incompletos o no válidos.");
  }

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
}

function crearCampoInstalacion(etiqueta, valor) {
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
  if (
    typeof valor !== "number" &&
    (typeof valor !== "string" || valor.trim() === "")
  ) {
    return null;
  }

  const numero = Number(valor);
  return Number.isInteger(numero) ? numero : null;
}
