import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorPreferenciasAdoptantes from "./services/gestorPreferenciasAdoptantes";
import * as mostrarUI from "./ui/mostrarUI";

const btnPreferencias = document.querySelector("#btn-preferencias");
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

const pintarErrorPrincipal = (texto) => {
  contenedorPrincipal.innerHTML = "";

  const h2 = document.createElement("h2");
  h2.style.color = "red";
  h2.textContent = texto;
  contenedorPrincipal.append(h2);
};

const abrirPreferencias = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

  if (!userToken) {
    pintarErrorPrincipal("Debes iniciar sesión para gestionar tus preferencias.");
    return;
  }

  const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);

  if (!datosUser) {
    pintarErrorPrincipal("No se han podido cargar tus datos de usuario.");
    return;
  }

  if (datosUser.rol !== "adoptante") {
    pintarErrorPrincipal("Solo los usuarios adoptantes pueden gestionar sus preferencias de adopción.");
    return;
  }

  const preferencias = await gestorPreferenciasAdoptantes.obtenerPreferencias(userToken);

  if (preferencias === false) {
    pintarErrorPrincipal("No se han podido cargar tus preferencias.");
    return;
  }

  mostrarUI.pintarFormularioPreferencias(preferencias);
};

if (btnPreferencias) {
  btnPreferencias.addEventListener("click", (event) => {
    event.preventDefault();
    abrirPreferencias();
  });
}

if (contenedorPrincipal) {
  contenedorPrincipal.addEventListener("submit", async (event) => {
    const formPreferencias = event.target;

    if (!formPreferencias || formPreferencias.id !== "formPreferencias") {
      return;
    }

    event.preventDefault();

    const mensajePreferencias = document.querySelector("#mensajePreferencias");
    mostrarUI.limpiarErrorModal(mensajePreferencias);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

    if (!userToken) {
      mostrarUI.pintarErrorModal(
        mensajePreferencias,
        "Debes iniciar sesión para guardar tus preferencias.",
      );
      return;
    }

    const formData = new FormData(formPreferencias);

    const datos = {
      especie: "",
      tamano: "",
      caracter: "",
      tipoVivienda: "",
      tamanoVivienda: "",
      jardin: false,
      tiempoDisponible: "",
      nivelActividad: "",
      ninos: false,
      otrosAnimales: false,
      necesidadesEspeciales: false,
      experiencia: "",
      restriccionesConvivencia: "",
    };

    if (formData.get("especie") !== "") {
      datos.especie = formData.get("especie");
    }

    if (formData.get("tamano") !== "") {
      datos.tamano = formData.get("tamano");
    }

    if (formData.get("caracter") !== "") {
      datos.caracter = formData.get("caracter");
    }

    if (formData.get("tipoVivienda") !== "") {
      datos.tipoVivienda = formData.get("tipoVivienda");
    }

    if (formData.get("tamanoVivienda") !== "") {
      datos.tamanoVivienda = formData.get("tamanoVivienda");
    }

    if (formData.get("jardin") === "si") {
      datos.jardin = true;
    }

    if (formData.get("tiempoDisponible") !== "") {
      datos.tiempoDisponible = formData.get("tiempoDisponible");
    }

    if (formData.get("nivelActividad") !== "") {
      datos.nivelActividad = formData.get("nivelActividad");
    }

    if (formData.get("ninos") === "si") {
      datos.ninos = true;
    }

    if (formData.get("otrosAnimales") === "si") {
      datos.otrosAnimales = true;
    }

    if (formData.get("necesidadesEspeciales") === "si") {
      datos.necesidadesEspeciales = true;
    }

    if (formData.get("experiencia") !== "") {
      datos.experiencia = formData.get("experiencia");
    }

    if (formData.get("restricciones") !== "") {
      datos.restriccionesConvivencia = formData.get("restricciones").trim();
    }

    const btnActualizar = formPreferencias.querySelector("#btnActualizarPreferencias");
    if (btnActualizar) {
      mostrarUI.pintarCargandoEnBoton(btnActualizar, "Guardando preferencias...");
    }

    const resultado = await gestorPreferenciasAdoptantes.actualizarPreferencias(datos, userToken);

    if (btnActualizar) {
      mostrarUI.restaurarBoton(btnActualizar);
    }

    if (resultado && resultado.success) {
      mostrarUI.pintarMensajeModal(
        mensajePreferencias,
        "Preferencias guardadas correctamente.",
        true,
      );
    } else {
      mostrarUI.pintarErrorModal(
        mensajePreferencias,
        "No se han podido guardar tus preferencias. Inténtalo de nuevo.",
      );
    }
  });

  contenedorPrincipal.addEventListener("click", (event) => {
    const boton = event.target;

    if (!boton || boton.id !== "btnReiniciarPreferencias") {
      return;
    }

    const formPreferencias = document.querySelector("#formPreferencias");
    if (formPreferencias) {
      formPreferencias.reset();
    }

    const mensajePreferencias = document.querySelector("#mensajePreferencias");
    mostrarUI.limpiarErrorModal(mensajePreferencias);
  });
}
