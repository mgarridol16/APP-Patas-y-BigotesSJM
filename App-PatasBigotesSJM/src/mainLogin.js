import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

document.addEventListener("DOMContentLoaded", () => {
    const modalLogin = document.querySelector("#modalLogin");
    const formLogin = document.querySelector("#formLogin");
    const btnLogin = document.querySelector("#btn-login");
    const btnCancelarLogin = document.querySelector("#btnCancelarLogin");
    const mensajeErrorLogin = document.querySelector("#mensajeErrorLogin");

    btnLogin.addEventListener("click", () => {
        formLogin.reset();
        mostrarUI.limpiarErrorModal(mensajeErrorLogin);
        modalLogin.showModal();
    });

    btnCancelarLogin.addEventListener("click", () => {
        formLogin.reset();
        mostrarUI.limpiarErrorModal(mensajeErrorLogin);
        modalLogin.close();
    });

    formLogin.addEventListener("submit", async (event) => {
        event.preventDefault();
        mostrarUI.limpiarErrorModal(mensajeErrorLogin);

        const datos = new FormData(formLogin);
        const email = datos.get("email").trim();
        const password = datos.get("password").trim();


        if (!email || !password) {
            mostrarUI.pintarErrorModal(mensajeErrorLogin, "Por favor, introduce tu email y contraseña.");
            return;
        }

        if (password.length < 6) {
            mostrarUI.pintarErrorModal(mensajeErrorLogin, "La contraseña debe tener al menos 6 caracteres.");
            return;
        }

        const btnSubmit = formLogin.querySelector("button[type='submit']");
        mostrarUI.pintarCargandoEnBoton(btnSubmit, "Iniciando sesión...");
        const user = await gestorLoginRegi.loguinUser(datos);
        mostrarUI.restaurarBoton(btnSubmit);

<<<<<<< HEAD
        if (user) {
            formLogin.reset();
            modalLogin.close();
            mostrarUI.cambiarMenuAUserLogueado();
            window.location.reload();
        } else {
            mostrarUI.pintarErrorModal(mensajeErrorLogin, "Credenciales incorrectas o error en el servidor.");
        }
    });
})
=======
    const user = await gestorLoginRegi.loguinUser(datos);

    console.log(user);
    formLogin.reset();
    modalLogin.close();

    if (user) {
        console.log("Usuario logueado con éxito:", user);
        mostrarUI.cambiarMenuAUserLogueado();
        mostrarUI.limpiarPrincipal();

        const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
        const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);
        if (datosUser) {
            mostrarUI.actualizarFotosEnPagina(datosUser.fotoPerfil);
        }
    } else {
        mostrarUI.pintarError();
    }
});
>>>>>>> develop
