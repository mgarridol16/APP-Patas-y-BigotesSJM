import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

// const iniciarAppSegunUser = async () => {
//     const tokenUser = gestorLoginRegi.recuperarTokenYidDeStorage();

//     if (tokenUser) {
//         const rolesUser = await gestorLoginRegi.obtenerRolesUser(tokenUser);

//         if (rolesUser) {
//             mostrarUI.cambiarMenuAUserLogueado();
//         } else {
//             mostrarUI.cambiarMenuAUserLogout();
//             mostrarUI.limpiarPrincipal();
//         }
//     } else {
//         mostrarUI.cambiarMenuAUserLogout();
//     }
// };

const iniciarAppSegunUser = () => {
    const tokenUser = gestorLoginRegi.recuperarTokenYidDeStorage();
    if (tokenUser && tokenUser.token) {
        mostrarUI.cambiarMenuAUserLogueado();
    } else {
        mostrarUI.cambiarMenuAUserLogout();
    }
};

document.addEventListener("DOMContentLoaded", () => {
    iniciarAppSegunUser();
});
