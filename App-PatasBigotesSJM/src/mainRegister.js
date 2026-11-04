import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

const modalRegister = document.querySelector("#modalRegister");
const formRegister = document.querySelector("#formRegister");
const btnRegister = document.querySelector("#btn-register");
const btnCancelarRegister = document.querySelector("#btnCancelarRegister");

btnRegister.addEventListener("click", () => {
    formRegister.reset();
    modalRegister.showModal();
});

btnCancelarRegister.addEventListener("click", () => {
    formRegister.reset();
    modalRegister.close();
});

formRegister.addEventListener("submit", async (event) => {
    event.preventDefault();


    mostrarUI.pintarCargando();


    const datos = new FormData(formRegister);
    const user = await gestorLoginRegi.registrarUser(datos);

    formRegister.reset();
    modalRegister.close();

    if (user) {
        console.log("Usuario registrado con éxito:", user);
            mostrarUI.cambiarMenuAUserLogueado();

    } else {
        mostrarUI.pintarError();

    }
});
