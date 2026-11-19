import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

const btnLogout = document.querySelector("#btn-logout");

if (btnLogout) {
    btnLogout.addEventListener("click", async () => {
        const datosSesion = gestorLoginRegi.recuperarTokenYidDeStorage();

        if (datosSesion) {
            const logoutExitoso = await gestorLoginRegi.logout(datosSesion);
            if (logoutExitoso) {
                mostrarUI.cambiarMenuAUserLogout();
                mostrarUI.limpiarPrincipal();
                mostrarUI.mostrarMenuSegunRol(null);
                window.dispatchEvent(new CustomEvent("sesion:cerrada"));
            }
        }
    });
}
