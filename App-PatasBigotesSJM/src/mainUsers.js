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
        localStorage.removeItem("token");
        mostrarUI.cambiarMenuAUserLogout();
        mostrarUI.mostrarMenuSegunRol(null);
    }
};

iniciarAppSegunUser();
mostrarUI.iniciarMenuResponsive();
