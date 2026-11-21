import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorTrabajadores from "./services/gestorTrabajadores";
import * as gestorGestionAnimales from "./services/gestorGestionAnimales";
import * as mostrarUI from "./ui/mostrarUI";
import { abrirModalNuevoHistorial } from "./mainHistorial";

const btnGestionAnimales = document.querySelector("#btn-gestionAnimales");
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

const modalAsociar = document.querySelector("#modalAsociarVets");
const formAsociar = document.querySelector("#formAsociarVets");
const btnCancelarAsociar = document.querySelector("#btnCancelarAsociar");
const errorAsociarP = document.querySelector("#mensajeErrorAsociar");
const nombreAnimalAsociar = document.querySelector("#nombreAnimalAsociar");
const contenedorCheckVets = document.querySelector("#contenedorCheckVets");

const modalFicha = document.querySelector("#modalFichaAnimalGestion");
const btnCerrarFicha = document.querySelector("#btnCerrarFichaGestion");
const bloqueEstadoFicha = document.querySelector("#bloqueEstadoFicha");
const selectEstadoFicha = document.querySelector("#selectEstadoFicha");
const btnGuardarEstado = document.querySelector("#btnGuardarEstado");
const errorEstadoP = document.querySelector("#mensajeErrorEstado");

let animalesCargados = [];
let veterinariosCargados = [];
let miTrabajadorId = null;
let rolActual = "";
let idAnimalAsociar = null;
let idAnimalFicha = null;

const recargarAnimales = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  const datos = await gestorGestionAnimales.obtenerAnimales(userToken);

  if (datos) {
    animalesCargados = datos.data;
    miTrabajadorId = datos.miTrabajadorId;
    mostrarUI.pintarTarjetasAnimales(
      animalesCargados,
      rolActual,
      miTrabajadorId,
    );
    return true;
  }

  return false;
};

const recargarVeterinarios = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  const trabajadores = await gestorTrabajadores.obtenerTrabajadores(userToken);

  if (trabajadores) {
    veterinariosCargados = [];
    trabajadores.forEach((t) => {
      if (t.puesto === "veterinario" && t.estado === "activo") {
        veterinariosCargados.push(t);
      }
    });
  }
};

if (btnGestionAnimales) {
  btnGestionAnimales.addEventListener("click", async (event) => {
    event.preventDefault();

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);

    if (datosUser && datosUser.rol) {
      rolActual = datosUser.rol;
    } else {
      rolActual = "";
    }

    await recargarVeterinarios();

    if (!(await recargarAnimales())) {
      contenedorPrincipal.innerHTML = "";
      const h2 = document.createElement("h2");
      h2.style.color = "red";
      h2.textContent = "No se han podido cargar los animales.";
      contenedorPrincipal.append(h2);
    }
  });
}

const abrirFichaGestion = (animal) => {
  document.querySelector("#fichaGestionNombre").textContent =
    animal.nombre || "No especificado";
  document.querySelector("#fichaGestionEspecie").textContent =
    animal.especie || "No especificado";
  document.querySelector("#fichaGestionRaza").textContent =
    animal.raza || "Mestizo";
  document.querySelector("#fichaGestionEdad").textContent = animal.edad || "-";
  document.querySelector("#fichaGestionSexo").textContent = animal.sexo || "-";
  document.querySelector("#fichaGestionTamano").textContent =
    animal.tamano || "-";
  document.querySelector("#fichaGestionPeso").textContent = animal.peso || "-";
  document.querySelector("#fichaGestionFecha").textContent =
    animal.fecha_entrada || "-";
  document.querySelector("#fichaGestionMotivo").textContent =
    animal.motivo_entrada || "Sin especificar";
  document.querySelector("#fichaGestionPersonalidad").textContent =
    animal.personalidad || "Sin especificar";

  const listaVets = document.querySelector("#fichaGestionVeterinarios");
  listaVets.innerHTML = "";

  if (animal.veterinarios.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Sin veterinarios asignados";
    listaVets.append(li);
  } else {
    animal.veterinarios.forEach((vet) => {
      const li = document.createElement("li");

      let texto = vet.nombre;
      if (vet.especialidad) {
        texto = texto + " (" + vet.especialidad + ")";
      }

      li.textContent = texto;
      listaVets.append(li);
    });
  }

  idAnimalFicha = animal.id;

  let estadoInicial = animal.estado_actual || "disponible";
  if (estadoInicial === "proceso") {
    estadoInicial = "tratamiento";
  }

  if (rolActual === "admin" || rolActual === "veterinario") {
    bloqueEstadoFicha.classList.remove("oculto");
    selectEstadoFicha.value = estadoInicial;
    mostrarUI.limpiarErrorModal(errorEstadoP);
  } else {
    bloqueEstadoFicha.classList.add("oculto");
  }

  const btnAbrirHistorialFicha = document.querySelector(
    "#btnAbrirHistorialDesdeFicha",
  );
  if (btnAbrirHistorialFicha) {
    const esVetAsignado =
      rolActual === "veterinario" &&
      animal.veterinarios.some((v) => v.id === miTrabajadorId);
    if (rolActual === "admin" || esVetAsignado) {
      btnAbrirHistorialFicha.classList.remove("oculto");
      btnAbrirHistorialFicha.onclick = () => {
        modalFicha.close();
        abrirModalNuevoHistorial(animal.id);
      };
    } else {
      btnAbrirHistorialFicha.classList.add("oculto");
    }
  }

  modalFicha.showModal();
};

const abrirModalAsociar = (animal) => {
  idAnimalAsociar = animal.id;
  nombreAnimalAsociar.textContent = animal.nombre;

  contenedorCheckVets.innerHTML = "";
  mostrarUI.limpiarErrorModal(errorAsociarP);

  veterinariosCargados.forEach((vet) => {
    const fila = document.createElement("label");
    fila.className = "filaCheckVet";

    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.className = "chkVet";
    chk.value = vet.id;

    const yaAsociado = animal.veterinarios.some((v) => v.id === vet.id);
    chk.checked = yaAsociado;
    chk.disabled = yaAsociado;

    let texto = " " + vet.nombre;
    if (vet.especialidad) {
      texto = texto + " (" + vet.especialidad + ")";
    }

    fila.append(chk, document.createTextNode(texto));
    contenedorCheckVets.append(fila);
  });

  modalAsociar.showModal();
};

if (btnCancelarAsociar) {
  btnCancelarAsociar.addEventListener("click", () => {
    contenedorCheckVets.innerHTML = "";
    idAnimalAsociar = null;
    mostrarUI.limpiarErrorModal(errorAsociarP);
    modalAsociar.close();
  });
}

if (btnCerrarFicha) {
  btnCerrarFicha.addEventListener("click", () => {
    modalFicha.close();
  });
}

if (formAsociar) {
  formAsociar.addEventListener("submit", async (event) => {
    event.preventDefault();
    mostrarUI.limpiarErrorModal(errorAsociarP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const checkboxes = contenedorCheckVets.querySelectorAll(".chkVet");

    const idVetsASumar = [];
    checkboxes.forEach((chk) => {
      if (chk.checked && !chk.disabled) {
        idVetsASumar.push(Number(chk.value));
      }
    });

    if (idVetsASumar.length === 0) {
      mostrarUI.pintarErrorModal(
        errorAsociarP,
        "Selecciona al menos un veterinario.",
      );
      return;
    }

    let hayError = false;

    for (const idVet of idVetsASumar) {
      if (!hayError) {
        const asociado = await gestorGestionAnimales.asociarVeterinarios(
          idAnimalAsociar,
          idVet,
          userToken,
        );

        if (!asociado) {
          hayError = true;
        }
      }
    }

    if (hayError) {
      mostrarUI.pintarErrorModal(
        errorAsociarP,
        "No se pudo asociar a todos los veterinarios.",
      );
      return;
    }

    contenedorCheckVets.innerHTML = "";
    idAnimalAsociar = null;
    modalAsociar.close();

    await recargarAnimales();
  });
}

if (contenedorPrincipal) {
  contenedorPrincipal.addEventListener("click", async (event) => {
    const elemento = event.target;

    if (elemento.classList.contains("btnFichaGestion")) {
      const id = Number(elemento.name);
      const animal = animalesCargados.find((a) => a.id === id);

      if (animal) {
        abrirFichaGestion(animal);
      }
    }

    if (elemento.classList.contains("btnAsociarVets")) {
      const id = Number(elemento.name);
      const animal = animalesCargados.find((a) => a.id === id);

      if (animal) {
        abrirModalAsociar(animal);
      }
    }

    if (elemento.classList.contains("btnDesasociarVet")) {
      const idAnimal = Number(elemento.name);
      const idVet = Number(elemento.dataset.vetId);

      if (idVet) {
        const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
        const hecho = await gestorGestionAnimales.desasociarVeterinariano(
          idAnimal,
          idVet,
          userToken,
        );

        if (hecho) {
          await recargarAnimales();
        }
      }
    }
  });
}

if (btnGuardarEstado) {
  btnGuardarEstado.addEventListener("click", async () => {
    mostrarUI.limpiarErrorModal(errorEstadoP);

    if (!idAnimalFicha) {
      return;
    }

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const hecho = await gestorGestionAnimales.cambiarEstadoAnimal(
      idAnimalFicha,
      selectEstadoFicha.value,
      userToken,
    );

    if (!hecho) {
      mostrarUI.pintarErrorModal(
        errorEstadoP,
        "No se pudo cambiar el estado del animal.",
      );
      return;
    }

    await recargarAnimales();
    modalFicha.close();
  });
}
