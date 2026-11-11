import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

const iniciarAppSegunUser = async () => {
    const tokenUser = gestorLoginRegi.recuperarTokenYidDeStorage();

    if (!tokenUser) {
        mostrarUI.cambiarMenuAUserLogout();
        mostrarUI.mostrarMenuSegunRol(null);
        return;
    }

    const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(tokenUser);

    if (datosUser) {
        mostrarUI.cambiarMenuAUserLogueado();
        mostrarUI.mostrarMenuSegunRol(datosUser.rol);
        mostrarUI.actualizarFotosEnPagina(datosUser.fotoPerfil);
    } else {
        mostrarUI.cambiarMenuAUserLogout();
        mostrarUI.mostrarMenuSegunRol(null);
        mostrarUI.limpiarPrincipal();
    }
};

iniciarAppSegunUser();

