import { recuperarTokenYidDeStorage } from "./services/gestorLoginRegi";
import { cambiarMenuAUserLogueado, pintarInstalaciones } from "./ui/mostrarUI";

const DIRECCION_API_INSTALACIONES = "http://127.0.0.1:8000/api/instalaciones";
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");
const botonInstalaciones = document.querySelector("#btn-instalaciones");

const elementos = {
  rejilla: document.querySelector("#rejillaInstalaciones"),
  botonAbrirAlta: document.querySelector("#btnAbrirFormularioInstalacion"),
  botonPendientes: document.querySelector("#btnVerAnimalesPendientes"),
  panelPendientes: document.querySelector("#panelAnimalesPendientes"),
  listaPendientes: document.querySelector("#listaAnimalesPendientes"),
  mensajeCarga: document.querySelector("#mensajeCargaInstalaciones"),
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
  inicializarVista();
}

function inicializarVista() {
  elementos.rejilla = document.querySelector("#rejillaInstalaciones");
  elementos.botonAbrirAlta = document.querySelector("#btnAbrirFormularioInstalacion");
  elementos.botonPendientes = document.querySelector("#btnVerAnimalesPendientes");
  elementos.panelPendientes = document.querySelector("#panelAnimalesPendientes");
  elementos.listaPendientes = document.querySelector("#listaAnimalesPendientes");
  elementos.mensajeCarga = document.querySelector("#mensajeCargaInstalaciones");

  if (!estanDisponiblesLosElementos()) {
    console.error("No se encontraron los elementos necesarios de instalaciones.");
    return;
  }

  elementos.botonAbrirAlta.addEventListener("click", abrirFormularioAlta);
  elementos.botonPendientes.addEventListener("click", mostrarPendientes);
  actualizarControles();
  cargarInstalaciones();
}

function estanDisponiblesLosElementos() {
  return Boolean(
    elementos.rejilla &&
      elementos.botonAbrirAlta &&
      elementos.botonPendientes &&
      elementos.panelPendientes &&
      elementos.listaPendientes &&
      elementos.mensajeCarga &&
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

if (elementos.modalAlta && elementos.formularioAlta && elementos.botonCancelarAlta &&
    elementos.modalEdicion && elementos.formularioEdicion && elementos.botonCancelarEdicion &&
    elementos.botonEliminar) {
  configurarEventos();
}

function mostrarPendientes() {
  elementos.panelPendientes.scrollIntoView({ behavior: "smooth", block: "start" });
}

function abrirFormularioAlta() {
  mostrarError(elementos.mensajeErrorAlta, "");
  elementos.modalAlta.showModal();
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
    elementos.rejilla.replaceChildren();
    elementos.listaPendientes.replaceChildren();
    elementos.mensajeCarga.textContent = "Inicia sesión con una cuenta administradora para consultar las instalaciones.";
  }

  if (elementos.modalAlta?.open) {
    elementos.modalAlta.close();
  }

  if (elementos.modalEdicion?.open) {
    elementos.modalEdicion.close();
  }

  elementos.formularioAlta?.reset();
  elementos.formularioEdicion?.reset();
}

function vistaActiva() {
  return Boolean(contenedorPrincipal && elementos.rejilla && contenedorPrincipal.contains(elementos.rejilla));
}

function actualizarControles() {
  const ocultar = !esAdministrador();
  elementos.botonAbrirAlta.classList.toggle("oculto", ocultar);
  elementos.botonPendientes.classList.toggle("oculto", ocultar);
  elementos.panelPendientes.classList.toggle("oculto", ocultar);
}

async function cargarInstalaciones() {
  if (!vistaActiva()) return;

  if (!sesionActual || !sesionActual.token) {
    elementos.mensajeCarga.textContent = "Inicia sesión con una cuenta administradora para consultar las instalaciones.";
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
    elementos.mensajeCarga.textContent = "";
    const tarjetas = resultado.data.map(crearTarjetaInstalacion);
    elementos.rejilla.replaceChildren(...tarjetas);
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
    elementos.mensajeCarga.textContent = error.message;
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
    especie_admitida: datos.get("especie_admitida"),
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
  campos.namedItem("especie_admitida").value = (instalacion.especie_admitida || "").trim().toLowerCase();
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
    especie_admitida: datos.get("especie_admitida"),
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

function pintarAnimalesPendientes(animales, instalaciones) {
  if (animales.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "No hay animales pendientes de asignación.";
    elementos.listaPendientes.replaceChildren(mensaje);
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

    const compatibles = instalaciones.filter((instalacion) => {
      const mantenimiento = (instalacion.estadoManteniemiento || "")
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
      return instalacion.activa && (instalacion.especie_admitida || "").trim().toLowerCase() === animal.especie.trim().toLowerCase() &&
        mantenimiento !== "revision" && instalacion.animalesAlojados < instalacion.capacidadMax;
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

  elementos.listaPendientes.replaceChildren(...formularios);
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
    crearCampoInstalacion("Especie admitida", instalacion.especie_admitida || "Sin definir"),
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
          elementos.mensajeCarga.textContent = error.message;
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
