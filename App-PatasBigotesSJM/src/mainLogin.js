import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

document.addEventListener("DOMContentLoaded", () => {
  const modalLogin = document.querySelector("#modalLogin");
  const formLogin = document.querySelector("#formLogin");
  const btnLogin = document.querySelector("#btn-login");
  const btnCancelarLogin = document.querySelector("#btnCancelarLogin");
  const mensajeErrorLogin = document.querySelector("#mensajeErrorLogin");

  if (btnLogin && modalLogin) {
    btnLogin.addEventListener("click", () => {
      formLogin.reset();
      if (mensajeErrorLogin) mostrarUI.limpiarErrorModal(mensajeErrorLogin);
      modalLogin.showModal();
    });
  }

  if (btnCancelarLogin && modalLogin) {
    btnCancelarLogin.addEventListener("click", () => {
      formLogin.reset();
      if (mensajeErrorLogin) mostrarUI.limpiarErrorModal(mensajeErrorLogin);
      modalLogin.close();
    });
  }

  if (formLogin) {
    formLogin.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (mensajeErrorLogin) mostrarUI.limpiarErrorModal(mensajeErrorLogin);

      const datos = new FormData(formLogin);
      const email = datos.get("email")?.trim();
      const password = datos.get("password")?.trim();

      if (!email || !password) {
        if (mensajeErrorLogin)
          mostrarUI.pintarErrorModal(
            mensajeErrorLogin,
            "Por favor, introduce tu email y contraseña.",
          );
        return;
      }

      if (password.length < 6) {
        if (mensajeErrorLogin)
          mostrarUI.pintarErrorModal(
            mensajeErrorLogin,
            "La contraseña debe tener al menos 6 caracteres.",
          );
        return;
      }

      const btnSubmit = formLogin.querySelector("button[type='submit']");
      if (btnSubmit)
        mostrarUI.pintarCargandoEnBoton(btnSubmit, "Iniciando sesión...");

      const user = await gestorLoginRegi.loguinUser(datos);

      if (btnSubmit) mostrarUI.restaurarBoton(btnSubmit);

      // Comprobamos si el login fue exitoso
      if (user) {
        console.log("Usuario logueado con éxito:", user);
        formLogin.reset();
        modalLogin.close(); // Se cierra SOLO si el login es correcto

        mostrarUI.cambiarMenuAUserLogueado();

        const contenedorPrincipal = document.querySelector(
          "#contenedorPrincipal",
        );
        if (contenedorPrincipal) {
          mostrarUI.limpiarPrincipal();
        }

        const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();
        const datosUser =
          await gestorLoginRegi.obtenerDatosUserLogueado(userToken);
        if (datosUser) {
          mostrarUI.actualizarFotosEnPagina(datosUser.fotoPerfil);
          mostrarUI.mostrarMenuSegunRol(datosUser.rol);
        }
      } else {
        // Si falla (credenciales incorrectas), el modal NO se cierra y pintamos el error dentro
        if (mensajeErrorLogin) {
          mostrarUI.pintarErrorModal(
            mensajeErrorLogin,
            "Credenciales incorrectas. Comprueba tu email y contraseña.",
          );
        }
      }
    });
  }
});
