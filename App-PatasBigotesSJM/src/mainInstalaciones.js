import { recuperarTokenYidDeStorage } from "./services/gestorLoginRegi";
import { cambiarMenuAUserLogueado, iniciarMenuResponsive, pintarInstalaciones } from "./ui/mostrarUI";

const DIRECCION_API_INSTALACIONES = "http://127.0.0.1:8000/api/instalaciones";
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");
const botonInstalaciones = document.querySelector("#btn-instalaciones");

let rejillaInstalaciones = document.querySelector("#rejillaInstalaciones");
let btnAbrirFormularioInstalacion = document.querySelector(
  "#btnAbrirFormularioInstalacion",
);
let panelAnimalesPendientes = document.querySelector("#panelAnimalesPendientes");
let listaAnimalesPendientes = document.querySelector("#listaAnimalesPendientes");
let mensajeCargaInstalaciones = document.querySelector("#mensajeCargaInstalaciones");
const modalCrearInstalacion = document.querySelector("#modalCrearInstalacion");
const formCrearInstalacion = document.querySelector("#formCrearInstalacion");
const btnCancelarInstalacion = document.querySelector("#btnCancelarInstalacion");
const mensajeErrorInstalacion = document.querySelector("#mensajeErrorInstalacion");
const modalEditarInstalacion = document.querySelector("#modalEditarInstalacion");
const formEditarInstalacion = document.querySelector("#formEditarInstalacion");
const btnCancelarEdicionInstalacion = document.querySelector(
  "#btnCancelarEdicionInstalacion",
);
const btnEliminarInstalacion = document.querySelector("#btnEliminarInstalacion");
const mensajeErrorEditarInstalacion = document.querySelector(
  "#mensajeErrorEditarInstalacion",
);

let sesionActual = recuperarTokenYidDeStorage();
let administradorConfirmadoPorApi = false;
let versionSesion = 0;
let versionCarga = 0;

if (botonInstalaciones) {
  botonInstalaciones.addEventListener("click", (evento) => {
    evento.preventDefault();
    versionCarga++;
    sesionActual = recuperarTokenYidDeStorage();
    administradorConfirmadoPorApi = false;
    pintarInstalaciones();
    inicializarVista();
  });
} else {
  document.addEventListener("DOMContentLoaded", iniciarPagina);
}
window.addEventListener("sesion:iniciada", iniciarSesion);
window.addEventListener("sesion:cerrada", cerrarSesion);
window.addEventListener("focus", () => {
  if (esAdministrador() && vistaActiva()) cargarInstalaciones();
});

function iniciarPagina() {
  iniciarMenuResponsive();
  inicializarVista();
}

function inicializarVista() {
  rejillaInstalaciones = document.querySelector("#rejillaInstalaciones");
  btnAbrirFormularioInstalacion = document.querySelector(
    "#btnAbrirFormularioInstalacion",
  );
  panelAnimalesPendientes = document.querySelector("#panelAnimalesPendientes");
  listaAnimalesPendientes = document.querySelector("#listaAnimalesPendientes");
  mensajeCargaInstalaciones = document.querySelector("#mensajeCargaInstalaciones");

  if (
    !rejillaInstalaciones ||
    !btnAbrirFormularioInstalacion ||
    !panelAnimalesPendientes ||
    !listaAnimalesPendientes ||
    !mensajeCargaInstalaciones ||
    !modalCrearInstalacion ||
    !formCrearInstalacion ||
    !btnCancelarInstalacion ||
    !mensajeErrorInstalacion ||
    !modalEditarInstalacion ||
    !formEditarInstalacion ||
    !btnCancelarEdicionInstalacion ||
    !btnEliminarInstalacion ||
    !mensajeErrorEditarInstalacion
  ) {
    console.error("No se encontraron los elementos necesarios de instalaciones.");
    return;
  }

  btnAbrirFormularioInstalacion.addEventListener("click", abrirFormularioAlta);
  actualizarControles();
  cargarInstalaciones();
}

function configurarEventos() {
  for (const formulario of [formCrearInstalacion, formEditarInstalacion]) {
    formulario.elements.namedItem("tipo").addEventListener("change", () => actualizarTipoZona(formulario));
  }
  btnCancelarInstalacion.addEventListener("click", () => {
    modalCrearInstalacion.close();
  });

  formCrearInstalacion.addEventListener("submit", crearInstalacion);
  btnCancelarEdicionInstalacion.addEventListener("click", () => {
    modalEditarInstalacion.close();
  });
  btnEliminarInstalacion.addEventListener("click", eliminarInstalacion);
  formEditarInstalacion.addEventListener("submit", actualizarInstalacion);
}

if (
  modalCrearInstalacion &&
  formCrearInstalacion &&
  btnCancelarInstalacion &&
  modalEditarInstalacion &&
  formEditarInstalacion &&
  btnCancelarEdicionInstalacion &&
  btnEliminarInstalacion
) {
  configurarEventos();
}

function abrirFormularioAlta() {
  actualizarTipoZona(formCrearInstalacion);
  mostrarError(mensajeErrorInstalacion, "");
  modalCrearInstalacion.showModal();
}

function actualizarTipoZona(formulario) {
  const enfermeria = formulario.elements.namedItem("tipo").value === "enfermeria";
  const especie = formulario.elements.namedItem("especie_admitida");
  const capacidad = formulario.elements.namedItem("capacidadMax");
  especie.disabled = enfermeria;
  especie.required = !enfermeria;
  capacidad.readOnly = enfermeria;
  if (enfermeria) capacidad.value = "1";
}

function iniciarSesion() {
  versionSesion++;
  sesionActual = recuperarTokenYidDeStorage();
  administradorConfirmadoPorApi = false;

  if (vistaActiva()) {
    actualizarControles();
    cargarInstalaciones();
  }
}

function cerrarSesion() {
  versionSesion++;
  sesionActual = null;
  administradorConfirmadoPorApi = false;
  if (vistaActiva()) {
    actualizarControles();
    rejillaInstalaciones.replaceChildren();
    listaAnimalesPendientes.replaceChildren();
    mensajeCargaInstalaciones.textContent = "Inicia sesión con una cuenta administradora para consultar las instalaciones.";
  }

  if (modalCrearInstalacion?.open) {
    modalCrearInstalacion.close();
  }

  if (modalEditarInstalacion?.open) {
    modalEditarInstalacion.close();
  }

  formCrearInstalacion?.reset();
  formEditarInstalacion?.reset();
}

function vistaActiva() {
  return Boolean(
    contenedorPrincipal &&
      rejillaInstalaciones &&
      contenedorPrincipal.contains(rejillaInstalaciones),
  );
}

function actualizarControles() {
  const ocultar = !esAdministrador();
  btnAbrirFormularioInstalacion.classList.toggle("oculto", ocultar);
  panelAnimalesPendientes.classList.toggle("oculto", ocultar);
}

async function cargarInstalaciones() {
  if (!vistaActiva()) return;

  if (!sesionActual || !sesionActual.token) {
    mensajeCargaInstalaciones.textContent = "Inicia sesión con una cuenta administradora para consultar las instalaciones.";
    return;
  }

  const versionPeticion = versionSesion;
  const cargaActual = ++versionCarga;
  const token = sesionActual.token;

  try {
    const [resultado, pendientes] = await Promise.all([
      solicitarApi(DIRECCION_API_INSTALACIONES, "GET", token),
      solicitarApi(`${DIRECCION_API_INSTALACIONES}/animales-pendientes`, "GET", token),
    ]);

    if (versionPeticion !== versionSesion || cargaActual !== versionCarga || !vistaActiva()) {
      return;
    }

    if (!resultado || !Array.isArray(resultado.data) || !pendientes || !Array.isArray(pendientes.data)) {
      throw new Error("El servidor ha devuelto datos de instalaciones no válidos.");
    }

    administradorConfirmadoPorApi = true;
    cambiarMenuAUserLogueado();
    actualizarControles();
    mensajeCargaInstalaciones.textContent = "";
    const tarjetas = resultado.data.map(crearTarjetaInstalacion);
    rejillaInstalaciones.replaceChildren(...tarjetas);
    pintarAnimalesPendientes(pendientes.data, resultado.data);
  } catch (error) {
    if (versionPeticion !== versionSesion || cargaActual !== versionCarga || !vistaActiva()) {
      return;
    }

    administradorConfirmadoPorApi = false;
    if (error.status === 403) {
      cambiarMenuAUserLogueado();
    }
    actualizarControles();
    console.error("Error al cargar las instalaciones:", error);
    mensajeCargaInstalaciones.textContent = error.message;
  }
}

async function crearInstalacion(evento) {
  evento.preventDefault();
  mostrarError(mensajeErrorInstalacion, "");

  if (!esAdministrador()) {
    mostrarError(
      mensajeErrorInstalacion,
      "Solo una cuenta administradora puede crear instalaciones.",
    );
    return;
  }

  const formulario = evento.currentTarget;
  const botonGuardar = formulario.querySelector('[type="submit"]');
  const datos = new FormData(formulario);
  const instalacion = {
    zona: datos.get("zona").trim(),
    tipo: datos.get("tipo"),
    especie_admitida: datos.get("especie_admitida") || null,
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
    modalCrearInstalacion.close();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al crear la instalación:", error);
    mostrarError(mensajeErrorInstalacion, error.message);
  } finally {
    botonGuardar.disabled = false;
  }
}

function abrirFormularioEdicion(instalacion) {
  const formulario = formEditarInstalacion;
  const campos = formulario.elements;

  campos.namedItem("id").value = instalacion.id;
  campos.namedItem("zona").value = instalacion.zona;
  campos.namedItem("tipo").value = instalacion.tipo || "normal";
  campos.namedItem("especie_admitida").value = normalizarEspecie(
    instalacion.especie_admitida,
  );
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

  actualizarTipoZona(formulario);
  mostrarError(mensajeErrorEditarInstalacion, "");
  modalEditarInstalacion.showModal();
}

async function actualizarInstalacion(evento) {
  evento.preventDefault();
  mostrarError(mensajeErrorEditarInstalacion, "");

  if (!esAdministrador()) {
    mostrarError(
      mensajeErrorEditarInstalacion,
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
    tipo: datos.get("tipo"),
    especie_admitida: datos.get("especie_admitida") || null,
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

    modalEditarInstalacion.close();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al editar la instalación:", error);
    mostrarError(mensajeErrorEditarInstalacion, error.message);
  } finally {
    botonGuardar.disabled = false;
  }
}

async function eliminarInstalacion() {
  mostrarError(mensajeErrorEditarInstalacion, "");

  if (!esAdministrador()) {
    mostrarError(
      mensajeErrorEditarInstalacion,
      "Solo una cuenta administradora puede borrar instalaciones.",
    );
    return;
  }

  const campos = formEditarInstalacion.elements;
  const id = campos.namedItem("id").value;
  const zona = campos.namedItem("zona").value;

  if (
    !window.confirm(
      `¿Seguro que quieres borrar la instalación "${zona}"? Esta acción no se puede deshacer.`,
    )
  ) {
    return;
  }

  const boton = btnEliminarInstalacion;
  boton.disabled = true;

  try {
    await solicitarApi(
      `${DIRECCION_API_INSTALACIONES}/${id}`,
      "DELETE",
      sesionActual.token,
    );

    modalEditarInstalacion.close();
    formEditarInstalacion.reset();
    await cargarInstalaciones();
  } catch (error) {
    console.error("Error al borrar la instalación:", error);
    mostrarError(mensajeErrorEditarInstalacion, error.message);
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
    resultado !== null && typeof (resultado.Error || resultado.message) === "string"
      ? resultado.Error || resultado.message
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

function pintarAnimalesPendientes(animales, instalaciones) {
  if (animales.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "No hay animales pendientes de asignación.";
    listaAnimalesPendientes.replaceChildren(mensaje);
    return;
  }

  const formularios = animales.map((animal) => {
    const formulario = document.createElement("form");
    formulario.className = "formAsignarAnimal";

    const etiqueta = document.createElement("label");
    etiqueta.htmlFor = `zona-animal-${animal.id}`;
    etiqueta.textContent = `${animal.nombre} (${animal.especie}) — zona compatible`;

    const selector = document.createElement("select");
    selector.id = etiqueta.htmlFor;
    selector.required = true;
    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = "Selecciona una zona";
    selector.appendChild(opcionInicial);

    const especieAnimal = normalizarEspecie(animal.especie);
    const compatibles = instalaciones.filter((instalacion) => {
      const mantenimiento = (instalacion.estadoManteniemiento || "").trim().toLowerCase();
      const especieInstalacion = normalizarEspecie(instalacion.especie_admitida);
      return (
        instalacion.activa &&
        (instalacion.tipo === "enfermeria" || especieInstalacion === especieAnimal) &&
        mantenimiento !== "revision" &&
        mantenimiento !== "revisión" &&
        instalacion.animalesAlojados < instalacion.capacidadMax
      );
    });

    for (const instalacion of compatibles) {
      const opcion = document.createElement("option");
      opcion.value = instalacion.id;
      opcion.textContent = `${instalacion.zona} (${instalacion.animalesAlojados}/${instalacion.capacidadMax})`;
      selector.appendChild(opcion);
    }

    const boton = document.createElement("button");
    boton.type = "submit";
    boton.className = "btnCrearInstalacion";
    boton.textContent = "Asignar";
    boton.disabled = compatibles.length === 0;

    const mensaje = document.createElement("p");
    mensaje.className = "mensajeFormularioInstalacion";
    mensaje.setAttribute("role", "alert");
    if (compatibles.length === 0) {
      mensaje.textContent = "No hay zonas compatibles disponibles. Revisa la especie, capacidad y estado de las zonas.";
    }

    formulario.addEventListener("submit", async (evento) => {
      evento.preventDefault();
      if (!esAdministrador()) return;
      boton.disabled = true;
      mensaje.textContent = "";
      try {
        await solicitarApi(`${DIRECCION_API_INSTALACIONES}/${selector.value}/animales`, "POST", sesionActual.token, {
          animal_id: animal.id,
        });
        await cargarInstalaciones();
      } catch (error) {
        console.error("Error al asignar el animal:", error);
        mensaje.textContent = error.message;
      } finally {
        boton.disabled = false;
      }
    });

    formulario.append(etiqueta, selector, boton, mensaje);
    return formulario;
  });

  listaAnimalesPendientes.replaceChildren(...formularios);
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
    crearCampoInstalacion("Tipo", instalacion.tipo === "enfermeria" ? "Enfermería" : "Normal"),
    crearCampoInstalacion("Especie admitida", instalacion.tipo === "enfermeria" ? "Todas" : instalacion.especie_admitida || "Sin definir"),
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
    if (!Array.isArray(instalacion.animales)) {
      throw new Error("La lista de animales asignados no es válida.");
    }
    for (const animal of instalacion.animales) {
      const fila = document.createElement("div");
      fila.className = "animalAsignado";
      const nombre = document.createElement("span");
      nombre.textContent = animal.nombre;
      const retirar = document.createElement("button");
      retirar.type = "button";
      retirar.className = "btnEditarInstalacion";
      retirar.textContent = "Retirar de la zona";
      retirar.addEventListener("click", async () => {
        if (!window.confirm(`¿Dejar a ${animal.nombre} pendiente de zona?`)) return;
        retirar.disabled = true;
        try {
          await solicitarApi(`${DIRECCION_API_INSTALACIONES}/${instalacion.id}/animales/${animal.id}`, "DELETE", sesionActual.token);
          await cargarInstalaciones();
        } catch (error) {
          console.error("Error al retirar el animal:", error);
          mensajeCargaInstalaciones.textContent = error.message;
        } finally {
          retirar.disabled = false;
        }
      });
      fila.append(nombre, retirar);
      tarjeta.appendChild(fila);
    }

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

function normalizarEspecie(valor) {
  const especie = (valor || "").trim().toLowerCase();
  if (especie === "") {
    return "";
  }

  if (especie === "aves") {
    return "ave";
  }

  if (especie.endsWith("s")) {
    return especie.slice(0, -1);
  }

  return especie;
}
