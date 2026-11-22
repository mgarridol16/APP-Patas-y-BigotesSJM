import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorHistorial from "./services/gestorHistorial";
import * as gestorGestionAnimales from "./services/gestorGestionAnimales";
import * as mostrarUI from "./ui/mostrarUI";

const btnHistorial = document.querySelector("#btn-historial");
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

const modalNuevoHistorial = document.querySelector("#modalNuevoHistorial");
const formNuevoHistorial = document.querySelector("#formNuevoHistorial");
const btnCancelarHistorial = document.querySelector("#btnCancelarHistorial");
const selectAnimalHistorial = document.querySelector("#animalHistorialSelect");
const errorHistorialP = document.querySelector("#mensajeErrorHistorial");

let rolActual = "";
let registrosCargados = [];
let miTrabajadorId = null;
let animalesDisponiblesParaUsuario = [];

const cargarVistaHistorial = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  if (!userToken) return;

  const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);
  rolActual = (datosUser?.rol || "").toLowerCase();

  const puedeCrear = ["admin", "administrador", "veterinario"].includes(rolActual);
  const registros = await gestorHistorial.obtenerHistoriales(userToken);

  if (registros !== false) {
    registrosCargados = registros;
    mostrarUI.pintarHistorialClinico(registrosCargados, puedeCrear);

    document
      .querySelector("#filtroTipoHistorial")
      ?.addEventListener("change", aplicarFiltrosHistorial);

    document
      .querySelector("#btnLimpiarFiltrosHistorial")
      ?.addEventListener("click", () => {
        const selTipo = document.querySelector("#filtroTipoHistorial");
        if (selTipo) selTipo.value = "";
        aplicarFiltrosHistorial();
      });
  } else {
    contenedorPrincipal.innerHTML = "<h2 style='color:red;'>No se pudo cargar el historial clínico.</h2>";
  }
};

const aplicarFiltrosHistorial = () => {
  const tipoSel = document.querySelector("#filtroTipoHistorial")?.value || "";

  const filtrados = registrosCargados.filter((reg) => {
    if (tipoSel && reg.tipo !== tipoSel) {
      return false;
    }
    return true;
  });

  mostrarUI.pintarFilasHistorial(filtrados);
};

export const abrirModalNuevoHistorial = async (animalPreseleccionadoId = null) => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  if (!userToken || !modalNuevoHistorial) return;

  const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);
  rolActual = (datosUser?.rol || "").toLowerCase();

  if (!["admin", "administrador", "veterinario"].includes(rolActual)) return;

  // Obtenemos los animales y el ID de trabajador del usuario logueado
  const respAnimales = await gestorGestionAnimales.obtenerAnimales(userToken);
  if (!respAnimales) return;

  const todosAnimales = respAnimales.data || [];
  miTrabajadorId = respAnimales.miTrabajadorId;

  // Si es admin ve todos; si es veterinario, SOLO los que tiene asignados
  if (rolActual === "admin" || rolActual === "administrador") {
    animalesDisponiblesParaUsuario = todosAnimales;
  } else if (rolActual === "veterinario") {
    animalesDisponiblesParaUsuario = todosAnimales.filter((animal) =>
      Array.isArray(animal.veterinarios) &&
      animal.veterinarios.some((vet) => vet.id === miTrabajadorId)
    );
  }

  // Rellenamos el <select> dinámicamente según las opciones disponibles
  selectAnimalHistorial.innerHTML = "";
  const opcionDefecto = document.createElement("option");
  opcionDefecto.value = "";
  opcionDefecto.disabled = true;
  opcionDefecto.selected = !animalPreseleccionadoId;
  opcionDefecto.textContent = animalesDisponiblesParaUsuario.length > 0
    ? "-- Selecciona un animal --"
    : "-- No tienes animales asignados --";
  selectAnimalHistorial.append(opcionDefecto);

  animalesDisponiblesParaUsuario.forEach((animal) => {
    const opt = document.createElement("option");
    opt.value = animal.id;
    opt.textContent = `${animal.nombre} (${animal.especie})`;
    if (animalPreseleccionadoId && Number(animalPreseleccionadoId) === animal.id) {
      opt.selected = true;
    }
    selectAnimalHistorial.append(opt);
  });

  formNuevoHistorial.reset();
  // Re-aplicamos la selección tras reset() si venía preseleccionado
  if (animalPreseleccionadoId) {
    selectAnimalHistorial.value = String(animalPreseleccionadoId);
  }
  // Fecha de hoy por defecto
  document.querySelector("#fechaHistorial").value = new Date().toISOString().split("T")[0];

  mostrarUI.limpiarErrorModal(errorHistorialP);
  modalNuevoHistorial.showModal();
};

if (btnHistorial) {
  btnHistorial.addEventListener("click", (e) => {
    e.preventDefault();
    cargarVistaHistorial();
  });
}

if (contenedorPrincipal) {
  contenedorPrincipal.addEventListener("click", (e) => {
    if (e.target && e.target.id === "btnNuevoHistorial") {
      abrirModalNuevoHistorial();
    }
  });
}

if (btnCancelarHistorial) {
  btnCancelarHistorial.addEventListener("click", () => {
    formNuevoHistorial.reset();
    mostrarUI.limpiarErrorModal(errorHistorialP);
    modalNuevoHistorial.close();
  });
}

if (formNuevoHistorial) {
  formNuevoHistorial.addEventListener("submit", async (e) => {
    e.preventDefault();
    mostrarUI.limpiarErrorModal(errorHistorialP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const datos = {
      animal_id: Number(selectAnimalHistorial.value),
      fecha: document.querySelector("#fechaHistorial").value,
      tipo: document.querySelector("#tipoHistorial").value,
      descripcion: document.querySelector("#descripcionHistorial").value.trim(),
      diagnostico: document.querySelector("#diagnosticoHistorial").value.trim() || null,
      tratamiento: document.querySelector("#tratamientoHistorial").value.trim() || null,
    };

    if (!datos.animal_id || !datos.fecha || !datos.tipo || !datos.descripcion) {
      mostrarUI.pintarErrorModal(errorHistorialP, "Completa todos los campos obligatorios (*).");
      return;
    }

    const resultado = await gestorHistorial.crearHistorial(datos, userToken);

    if (resultado && resultado.error) {
      mostrarUI.pintarErrorModal(errorHistorialP, resultado.error);
      return;
    }

    formNuevoHistorial.reset();
    modalNuevoHistorial.close();

    // Si estamos viendo la pestaña de historial, la recargamos al instante
    if (document.querySelector("#btnNuevoHistorial")) {
      await cargarVistaHistorial();
    }
  });
}