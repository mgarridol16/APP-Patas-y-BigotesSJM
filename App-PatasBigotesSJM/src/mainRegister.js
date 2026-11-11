import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

document.addEventListener("DOMContentLoaded", () => {
  const modalRegister = document.querySelector("#modalRegister");
  const formRegister = document.querySelector("#formRegister");
  const btnRegister = document.querySelector("#btn-register");
  const btnCancelarRegister = document.querySelector("#btnCancelarRegister");

  const errorRegisterP = document.querySelector("#mensajeErrorRegister");

  if (btnRegister) {
    btnRegister.addEventListener("click", () => {
      formRegister.reset();
      mostrarUI.limpiarErrorModal(errorRegisterP);
      modalRegister.showModal();
    });
  }

  if (btnCancelarRegister) {
    btnCancelarRegister.addEventListener("click", () => {
      formRegister.reset();
      mostrarUI.limpiarErrorModal(errorRegisterP);
      modalRegister.close();
    });
  }

  if (formRegister) {
    formRegister.addEventListener("submit", async (event) => {
      event.preventDefault();
      mostrarUI.limpiarErrorModal(errorRegisterP);

      const datos = new FormData(formRegister);
      const name = datos.get("name").trim();
      const email = datos.get("email").trim();
      const password = datos.get("password").trim();

      if (!name || !email || !password) {
        mostrarUI.pintarErrorModal(
          errorRegisterP,
          "Todos los campos son obligatorios.",
        );
        return;
      }

      const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
      if (name.length < 3) {
        mostrarUI.pintarErrorModal(
          errorRegisterP,
          "El nombre debe tener al menos 3 letras.",
        );
        return;
      }
      if (!nameRegex.test(name)) {
        mostrarUI.pintarErrorModal(
          errorRegisterP,
          "El nombre solo puede contener letras y espacios.",
        );
        return;
      }

      if (password.length < 6) {
        mostrarUI.pintarErrorModal(
          errorRegisterP,
          "La contraseña debe tener al menos 6 caracteres.",
        );
        return;
      }

<<<<<<< HEAD
      mostrarUI.pintarCargando();
      const user = await gestorLoginRegi.registrarUser(datos);
=======
        mostrarUI.pintarCargando();

        let urlFoto = null;
        const archivo = datos.get("image");

        if (archivo && archivo.size > 0) {
            try {
                const respuesta = await fetch(formRegister.action, {
                    method: "POST",
                    body: datos
                });

                const resultado = await respuesta.json();

                if (!respuesta.ok) {
                    mostrarUI.pintarErrorModal(errorRegisterP, resultado.error || "Error al subir la imagen.");
                    return;
                }

                urlFoto = resultado.url;
            } catch (error) {
                console.error("Error de conexión:", error);
                mostrarUI.pintarErrorModal(errorRegisterP, "Error de conexión con el servidor.");
                return;
            }
        }

        const user = await gestorLoginRegi.registrarUser(datos, urlFoto);
>>>>>>> develop

      formRegister.reset();
      modalRegister.close();

      if (user) {
        mostrarUI.cambiarMenuAUserLogueado();
        modalRegister.close();
<<<<<<< HEAD
        window.location.reload();
      } else {
        mostrarUI.pintarError();
      }
=======

        if (user) {
            mostrarUI.cambiarMenuAUserLogueado();
            mostrarUI.limpiarPrincipal();
            mostrarUI.actualizarFotosEnPagina(urlFoto);
        } else {
            mostrarUI.pintarError();
        }
>>>>>>> develop
    });
  }
});
