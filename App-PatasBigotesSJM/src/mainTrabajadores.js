import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorTrabajadores from "./services/gestorTrabajadores";
import * as mostrarUI from "./ui/mostrarUI";

const btnPersonal = document.querySelector("#btn-personal");
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

const modalTrabajadorEdit = document.querySelector("#modalTrabajadorEdit");
const formTrabajadorEdit = document.querySelector("#formTrabajadorEdit");
const btnCancelarTrabajadorEdit = document.querySelector("#btnCancelarTrabajadorEdit");
const errorTrabajadorEditP = document.querySelector("#mensajeErrorTrabajadorEdit");

const modalTrabajadorCreate = document.querySelector("#modalTrabajadorCreate");
const formTrabajadorCreate = document.querySelector("#formTrabajadorCreate");
const btnCancelarTrabajadorCreate = document.querySelector("#btnCancelarTrabajadorCreate");
const errorTrabajadorCreateP = document.querySelector("#mensajeErrorTrabajadorCreate");
const imgFotoTrabajadorCreate = document.querySelector("#fotoTrabajadorCreate");
const inputFotoTrabajadorCreate = document.querySelector("#fotoArchivoTrabajadorCreate");

const imgFotoTrabajadorEdit = document.querySelector("#fotoTrabajadorEdit");
const inputFotoTrabajadorEdit = document.querySelector("#fotoArchivoTrabajadorEdit");

let idTrabajadorEditar = null;
let trabajadoresCargados = [];
let puedeEditar = false;

const recargarTabla = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  const trabajadores = await gestorTrabajadores.obtenerTrabajadores(userToken);

  if (trabajadores) {
    trabajadoresCargados = trabajadores;
    mostrarUI.pintarTablaTrabajadores(trabajadores, puedeEditar);
    return true;
  }

  return false;
};

if (btnPersonal) {
  btnPersonal.addEventListener("click", async (event) => {
    event.preventDefault();

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);

    if (datosUser && datosUser.rol === "admin") {
      puedeEditar = true;
    } else {
      puedeEditar = false;
    }

    if (!(await recargarTabla())) {
      contenedorPrincipal.innerHTML = "";
      const h2 = document.createElement("h2");
      h2.style.color = "red";
      h2.textContent = "No se han podido cargar los trabajadores.";
      contenedorPrincipal.append(h2);
    }
  });
}

if (contenedorPrincipal) {
  contenedorPrincipal.addEventListener("click", async (event) => {
    const elemento = event.target;

    if (elemento.classList.contains("btnCrearTrabajador")) {
      formTrabajadorCreate.reset();
      mostrarUI.limpiarErrorModal(errorTrabajadorCreateP);
      if (imgFotoTrabajadorCreate) {
        imgFotoTrabajadorCreate.src = "sin.url";
      }
      alternarEspecialidadSegunPuesto(formTrabajadorCreate);
      modalTrabajadorCreate.showModal();
    }

    if (elemento.classList.contains("btnTrabajadorEditar")) {
      const id = Number(elemento.name);
      const trabajador = trabajadoresCargados.find((t) => t.id === id);

      if (trabajador) {
        idTrabajadorEditar = id;
        formTrabajadorEdit.querySelector("#nombreTrabajadorEdit").value = trabajador.nombre;
        formTrabajadorEdit.querySelector("#tlfTrabajadorEdit").value = trabajador.tlf;
        formTrabajadorEdit.querySelector("#puestoTrabajadorEdit").value = trabajador.puesto;
        formTrabajadorEdit.querySelector("#especialidadTrabajadorEdit").value = trabajador.especialidad || "";
        formTrabajadorEdit.querySelector("#disponibilidadTrabajadorEdit").value = trabajador.disponibilidad;
        formTrabajadorEdit.querySelector("#estadoTrabajadorEdit").value = trabajador.estado;

        if (imgFotoTrabajadorEdit) {
          let foto = "sin.url";
          if (trabajador.user && trabajador.user.foto_perfil) {
            foto = trabajador.user.foto_perfil;
          }
          imgFotoTrabajadorEdit.src = foto;
        }

        mostrarUI.limpiarErrorModal(errorTrabajadorEditP);
        alternarEspecialidadSegunPuesto(formTrabajadorEdit);
        modalTrabajadorEdit.showModal();
      }
    }

    if (
      elemento.classList.contains("btnTrabajadorDesactivar") ||
      elemento.classList.contains("btnTrabajadorActivar")
    ) {
      const id = Number(elemento.name);
      const esDesactivar = elemento.classList.contains("btnTrabajadorDesactivar");

      const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

      let hecho = false;
      if (esDesactivar) {
        hecho = await gestorTrabajadores.desactivarTrabajador(id, userToken);
      } else {
        hecho = await gestorTrabajadores.activarTrabajador(id, userToken);
      }

      if (hecho) {
        await recargarTabla();
      }
    }
  });
}

const alternarEspecialidadSegunPuesto = (form) => {
  const selectPuesto = form.querySelector("#puestoTrabajadorCreate, #puestoTrabajadorEdit");
  const inputEspecialidad = form.querySelector("#especialidadTrabajadorCreate, #especialidadTrabajadorEdit");

  if (!selectPuesto || !inputEspecialidad) {
    return;
  }

  const alternar = () => {
    const esVeterinario = selectPuesto.value === "veterinario";
    inputEspecialidad.disabled = !esVeterinario;

    if (!esVeterinario) {
      inputEspecialidad.value = "";
    }
  };

  selectPuesto.onchange = alternar;
  alternar();
};

if (btnCancelarTrabajadorEdit) {
  btnCancelarTrabajadorEdit.addEventListener("click", () => {
    formTrabajadorEdit.reset();
    idTrabajadorEditar = null;
    mostrarUI.limpiarErrorModal(errorTrabajadorEditP);
    modalTrabajadorEdit.close();
  });
}

if (btnCancelarTrabajadorCreate) {
  btnCancelarTrabajadorCreate.addEventListener("click", () => {
    formTrabajadorCreate.reset();
    mostrarUI.limpiarErrorModal(errorTrabajadorCreateP);
    modalTrabajadorCreate.close();
  });
}

if (formTrabajadorEdit) {
  formTrabajadorEdit.addEventListener("submit", async (event) => {
    event.preventDefault();
    mostrarUI.limpiarErrorModal(errorTrabajadorEditP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

    const especialidad = formTrabajadorEdit.querySelector("#especialidadTrabajadorEdit").value.trim();

    const datos = {
      nombre: formTrabajadorEdit.querySelector("#nombreTrabajadorEdit").value.trim(),
      tlf: formTrabajadorEdit.querySelector("#tlfTrabajadorEdit").value.trim(),
      puesto: formTrabajadorEdit.querySelector("#puestoTrabajadorEdit").value,
      especialidad: especialidad,
      disponibilidad: formTrabajadorEdit.querySelector("#disponibilidadTrabajadorEdit").value,
      estado: formTrabajadorEdit.querySelector("#estadoTrabajadorEdit").value,
    };

    if (!datos.nombre || !datos.tlf) {
      mostrarUI.pintarErrorModal(errorTrabajadorEditP, "Completa nombre y teléfono.");
      return;
    }

    if (datos.puesto === "veterinario" && !datos.especialidad) {
      mostrarUI.pintarErrorModal(errorTrabajadorEditP, "Indica la especialidad del veterinario.");
      return;
    }

    const archivoFoto = inputFotoTrabajadorEdit.files[0];

    if (archivoFoto && archivoFoto.size > 0) {
      const urlFoto = await gestorTrabajadores.subirFotoTrabajador(archivoFoto);

      if (!urlFoto) {
        mostrarUI.pintarErrorModal(errorTrabajadorEditP, "Error al subir la imagen.");
        return;
      }

      datos.foto_perfil = urlFoto;
    }

    const editado = await gestorTrabajadores.editarTrabajador(
      idTrabajadorEditar,
      datos,
      userToken,
    );

    if (!editado) {
      mostrarUI.pintarErrorModal(
        errorTrabajadorEditP,
        "No se pudo guardar el trabajador.",
      );
      return;
    }

    formTrabajadorEdit.reset();
    idTrabajadorEditar = null;
    modalTrabajadorEdit.close();

    await recargarTabla();
  });
}

if (formTrabajadorCreate) {
  formTrabajadorCreate.addEventListener("submit", async (event) => {
    event.preventDefault();
    mostrarUI.limpiarErrorModal(errorTrabajadorCreateP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

    const especialidad = formTrabajadorCreate.querySelector("#especialidadTrabajadorCreate").value.trim();

    const datos = {
      nombre: formTrabajadorCreate.querySelector("#nombreTrabajadorCreate").value.trim(),
      email: formTrabajadorCreate.querySelector("#emailTrabajadorCreate").value.trim(),
      password: formTrabajadorCreate.querySelector("#passwordTrabajadorCreate").value,
      tlf: formTrabajadorCreate.querySelector("#tlfTrabajadorCreate").value.trim(),
      puesto: formTrabajadorCreate.querySelector("#puestoTrabajadorCreate").value,
      especialidad: especialidad,
      disponibilidad: formTrabajadorCreate.querySelector("#disponibilidadTrabajadorCreate").value,
      estado: formTrabajadorCreate.querySelector("#estadoTrabajadorCreate").value,
    };

    if (!datos.nombre || !datos.email || !datos.password || !datos.tlf) {
      mostrarUI.pintarErrorModal(
        errorTrabajadorCreateP,
        "Completa nombre, email, contraseña y teléfono.",
      );
      return;
    }

    if (datos.password.length < 6) {
      mostrarUI.pintarErrorModal(
        errorTrabajadorCreateP,
        "La contraseña debe tener al menos 6 caracteres.",
      );
      return;
    }

    if (datos.puesto === "veterinario" && !datos.especialidad) {
      mostrarUI.pintarErrorModal(
        errorTrabajadorCreateP,
        "Indica la especialidad del veterinario.",
      );
      return;
    }

    let urlFoto = null;
    const archivoFoto = inputFotoTrabajadorCreate.files[0];

    if (archivoFoto && archivoFoto.size > 0) {
      urlFoto = await gestorTrabajadores.subirFotoTrabajador(archivoFoto);

      if (!urlFoto) {
        mostrarUI.pintarErrorModal(errorTrabajadorCreateP, "Error al subir la imagen.");
        return;
      }
    }

    const creado = await gestorTrabajadores.crearTrabajador(datos, userToken, urlFoto);

    if (!creado) {
      mostrarUI.pintarErrorModal(
        errorTrabajadorCreateP,
        "No se pudo crear el trabajador.",
      );
      return;
    }

    formTrabajadorCreate.reset();
    modalTrabajadorCreate.close();

    await recargarTabla();
  });
}
