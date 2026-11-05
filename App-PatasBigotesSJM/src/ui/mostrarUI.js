const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

export const pintarCargando = () => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.innerText = "Cargando..."
    contenedorPrincipal.append(h2);
}

export const pintarError = () => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.style = "color:red";
    h2.innerText = "No se ha podido registrar el usuario...";
    contenedorPrincipal.appendChild(h2);
}

export const limpiarPrincipal = () => {
    contenedorPrincipal.innerHTML = "";
}


export const cambiarMenuAUserLogueado = () => {
    const divInvitado = document.querySelector("#botones-invitado");
    const divLogueado = document.querySelector("#botones-logueado");

    if (divInvitado && divLogueado) {
        divInvitado.classList.add("oculto");
        divLogueado.classList.remove("oculto");
    }
};

export const cambiarMenuAUserLogout = () => {
    const divInvitado = document.querySelector("#botones-invitado");
    const divLogueado = document.querySelector("#botones-logueado");

    if (divInvitado && divLogueado) {
        divInvitado.classList.remove("oculto");
        divLogueado.classList.add("oculto");
    }
};

export const pintarErrorModal = (elementoError, mensaje) => {
    if (elementoError) {
        elementoError.textContent = mensaje;
        elementoError.style.display = "block";
    }
};

export const limpiarErrorModal = (elementoError) => {
    if (elementoError) {
        elementoError.textContent = "";
        elementoError.style.display = "none";
    }
};


