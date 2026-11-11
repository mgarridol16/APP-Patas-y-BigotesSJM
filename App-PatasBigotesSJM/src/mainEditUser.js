import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

const btnMostrarEditar = document.querySelector("#btn-editUser")
const modalEditUser = document.querySelector("#modalEditUser");
const formEditar = document.querySelector("#formEditar");
const btnCancelarEdit = document.querySelector("#btnCancelarEdit");

const errorEditP = document.querySelector("#mensajeErrorEdit");

const btnEditFoto = document.querySelector("#editFoto");
const modalEditFoto = document.querySelector("#modalEditFoto");
const formEditFoto = document.querySelector("#formEditarFoto");
const btnCancelarEditFoto = document.querySelector("#btnCancelarFoto");
const errorEditFotoP = document.querySelector("#mensajeErrorEditFoto");
const inputEditarFoto = document.querySelector("#editarFoto");

const btnPasswordNew = document.querySelector("#btn-passwordNew");

const cargarDatosFormEdit = async () => {


    const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
    const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);

    //

    if(datosUser){
        const nameEdit = document.querySelector("#nameEdit");
        nameEdit.value = datosUser.name;

        const emailEdit = document.querySelector("#emailEdit");
        emailEdit.value = datosUser.email;

        mostrarUI.actualizarFotosEnPagina(datosUser.fotoPerfil);


    }



}

if (btnEditFoto){
    btnEditFoto.addEventListener("click", () => {
        formEditFoto.reset();
        mostrarUI.limpiarErrorModal(errorEditP);
        modalEditFoto.showModal();
        modalEditUser.close();
    })
}

if (btnCancelarEditFoto){
    btnCancelarEditFoto.addEventListener("click", () => {
        formEditFoto.reset();
        mostrarUI.limpiarErrorModal(errorEditFotoP);
        modalEditFoto.close();
    })
}

if (formEditFoto) {
    formEditFoto.addEventListener("submit", async (event) => {

        event.preventDefault();

        mostrarUI.limpiarErrorModal(errorEditFotoP);

        const archivo = inputEditarFoto?.files[0];
        if (!archivo) {
            mostrarUI.pintarErrorModal(errorEditFotoP, "Selecciona una imagen.");
            return;
        }


        const datos = new FormData(formEditFoto);

        try {

            const respuesta = await fetch(formEditFoto.action, {
                method: "POST",
                body: datos
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                mostrarUI.pintarErrorModal(errorEditFotoP, resultado.error || "Error al subir la imagen.");
                return;
            }


            mostrarUI.actualizarFotosEnPagina(resultado.url);


            const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
            const guardado = await gestorLoginRegi.cambiarFotoPerfil(resultado.url, userToken);

            if (guardado) {
                formEditFoto.reset();
                modalEditFoto.close();
            } else {
                mostrarUI.pintarErrorModal(errorEditFotoP, "La imagen se subió pero no se pudo guardar en tu perfil. Inténtalo de nuevo.");
            }

        } catch (error) {
            console.error("Error de conexión:", error);
            mostrarUI.pintarErrorModal(errorEditFotoP, "Error de conexión con el servidor.");
        }
    });
}



if (btnMostrarEditar) {
    btnMostrarEditar.addEventListener("click", () => {
        cargarDatosFormEdit();
        formEditar.reset();
        mostrarUI.limpiarErrorModal(errorEditP);
        modalEditUser.showModal();
    });
}

if (btnCancelarEdit) {
    btnCancelarEdit.addEventListener("click", () => {
        formEditar.reset();
        mostrarUI.limpiarErrorModal(errorEditP);
        modalEditUser.close();
    });
}

if (formEditar) {
    formEditar.addEventListener("submit", async (event) => {
        event.preventDefault();
        mostrarUI.limpiarErrorModal(errorEditP);

        const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
        const datos = new FormData(formEditar);
        const name = datos.get("nameEdit").trim();
        const email = datos.get("emailEdit").trim();
        const foto = datos.get("fotoPerfil");

        if (!name && !email && !(foto && foto.size > 0)) {
            mostrarUI.pintarErrorModal(errorEditP, "No has cambiado ningún dato.");
            return;
        }

        const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
        if (name && name.length < 3) {
            mostrarUI.pintarErrorModal(errorEditP, "El nombre debe tener al menos 3 letras.");
            return;
        }
        if (name && !nameRegex.test(name)) {
            mostrarUI.pintarErrorModal(errorEditP, "El nombre solo puede contener letras y espacios.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (email && !emailRegex.test(email)) {
            mostrarUI.pintarErrorModal(errorEditP, "Introduce un email válido.");
            return;
        }

        mostrarUI.pintarCargando();
        const user = await gestorLoginRegi.editUser(datos, userToken);

        formEditar.reset();
        modalEditUser.close();

        if (user) {
            mostrarUI.cambiarMenuAUserLogueado();
            mostrarUI.limpiarPrincipal();
        } else {
            mostrarUI.pintarError();
        }
    });
}

if(btnPasswordNew){
    btnPasswordNew.addEventListener("click", async () => {
        mostrarUI.limpiarErrorModal(errorEditP);

        const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
        const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);
        const nuevaContra = await gestorLoginRegi.cambiarContraseña(userToken, datosUser);

        if(nuevaContra){
            mostrarUI.pintarMensajeModal(errorEditP, nuevaContra, true);
        }else{
            mostrarUI.pintarErrorModal(errorEditP, "No se pudo cambiar la contraseña, intenta de nuevo.");
        }
    });
}



