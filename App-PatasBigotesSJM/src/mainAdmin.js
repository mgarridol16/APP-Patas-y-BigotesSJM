import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorAdmin from "./services/gestorAdmin";
import * as mostrarUI from "./ui/mostrarUI";

const btnPanelAdmin = document.querySelector("#btn-panelAdmin");
const contenedorPrincipal = document.querySelector("#contenedorPrincipal");
const btnHome = document.querySelector("#btn-home");

const modalAdminEdit = document.querySelector("#modalAdminEdit");
const formAdminEdit = document.querySelector("#formAdminEdit");
const btnCancelarAdminEdit = document.querySelector("#btnCancelarAdminEdit");
const errorAdminEditP = document.querySelector("#mensajeErrorAdminEdit");

const modalAdminCreate = document.querySelector("#modalAdminCreate");
const formAdminCreate = document.querySelector("#formAdminCreate");
const btnCancelarAdminCreate = document.querySelector(
  "#btnCancelarAdminCreate",
);
const errorAdminCreateP = document.querySelector("#mensajeErrorAdminCreate");

let idUserEditar = null;
let usuariosCargados = [];

const recargarTabla = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
  const users = await gestorAdmin.obtenerUsuarios(userToken);

  if (users) {
    usuariosCargados = users;
    mostrarUI.pintarTablaUsers(users);
  }
};

if (btnPanelAdmin) {
  btnPanelAdmin.addEventListener("click", async (event) => {
    event.preventDefault();

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const users = await gestorAdmin.obtenerUsuarios(userToken);

    if (users) {
      usuariosCargados = users;
      mostrarUI.pintarTablaUsers(users);
    } else {
      contenedorPrincipal.innerHTML = "";
      const h2 = document.createElement("h2");
      h2.style.color = "red";
      h2.textContent = "No se han podido cargar los usuarios.";
      contenedorPrincipal.append(h2);
    }
  });
}

if (btnHome) {
  btnHome.addEventListener("click", (event) => {
    event.preventDefault();
    mostrarUI.pintarHome();
  });
}

if (contenedorPrincipal) {
  contenedorPrincipal.addEventListener("click", async (event) => {
    const elemento = event.target;

    if (elemento.classList.contains("btnCrearUser")) {
      formAdminCreate.reset();
      mostrarUI.limpiarErrorModal(errorAdminCreateP);
      modalAdminCreate.showModal();
    }

    if (elemento.classList.contains("btnAdminEditar")) {
      const id = Number(elemento.name);
      const user = usuariosCargados.find((u) => u.id === id);

      if (user) {
        idUserEditar = id;
        formAdminEdit.querySelector("#nameAdminEdit").value = user.name;
        formAdminEdit.querySelector("#rolAdminEdit").value = user.rol;
        mostrarUI.limpiarErrorModal(errorAdminEditP);
        modalAdminEdit.showModal();
      }
    }

    if (
      elemento.classList.contains("btnAdminEliminar") ||
      elemento.classList.contains("btnAdminActivar")
    ) {
            const id = Number(elemento.name);
            const esEliminar = elemento.classList.contains("btnAdminEliminar");

            const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
      const hecho = esEliminar
        ? await gestorAdmin.desactivarUser(id, userToken)
        : await gestorAdmin.activarUser(id, userToken);

      if (hecho) {
        await recargarTabla();
      }
    }
  });
}

if (btnCancelarAdminEdit) {
  btnCancelarAdminEdit.addEventListener("click", () => {
    formAdminEdit.reset();
    idUserEditar = null;
    mostrarUI.limpiarErrorModal(errorAdminEditP);
    modalAdminEdit.close();
  });
}

if (btnCancelarAdminCreate) {
  btnCancelarAdminCreate.addEventListener("click", () => {
    formAdminCreate.reset();
    mostrarUI.limpiarErrorModal(errorAdminCreateP);
    modalAdminCreate.close();
  });
}

if (formAdminEdit) {
  formAdminEdit.addEventListener("submit", async (event) => {
    event.preventDefault();
    mostrarUI.limpiarErrorModal(errorAdminEditP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

    const datos = {
      name: formAdminEdit.querySelector("#nameAdminEdit").value.trim(),
      rol: formAdminEdit.querySelector("#rolAdminEdit").value,
    };

    if (!datos.name) {
      mostrarUI.pintarErrorModal(errorAdminEditP, "Introduce un nombre.");
      return;
    }

    const editado = await gestorAdmin.editarUserAdmin(
      idUserEditar,
      datos,
      userToken,
    );

    if (!editado) {
      mostrarUI.pintarErrorModal(
        errorAdminEditP,
        "No se pudo guardar el usuario.",
      );
      return;
    }

    formAdminEdit.reset();
    idUserEditar = null;
    modalAdminEdit.close();

    await recargarTabla();
  });
}

if (formAdminCreate) {
  formAdminCreate.addEventListener("submit", async (event) => {
    event.preventDefault();
    mostrarUI.limpiarErrorModal(errorAdminCreateP);

    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

    const datos = {
      name: formAdminCreate.querySelector("#nameAdminCreate").value.trim(),
      email: formAdminCreate.querySelector("#emailAdminCreate").value.trim(),
      password: formAdminCreate.querySelector("#passwordAdminCreate").value,
      rol: formAdminCreate.querySelector("#rolAdminCreate").value,
    };

    if (!datos.name || !datos.email || !datos.password) {
      mostrarUI.pintarErrorModal(
        errorAdminCreateP,
        "Completa nombre, email y contraseña.",
      );
      return;
    }

    if (datos.password.length < 6) {
      mostrarUI.pintarErrorModal(
        errorAdminCreateP,
        "La contraseña debe tener al menos 6 caracteres.",
      );
      return;
    }

    const creado = await gestorAdmin.crearUser(datos, userToken);

    if (!creado) {
      mostrarUI.pintarErrorModal(
        errorAdminCreateP,
        "No se pudo crear el usuario.",
      );
      return;
    }

    formAdminCreate.reset();
    modalAdminCreate.close();

    await recargarTabla();
  });
}
