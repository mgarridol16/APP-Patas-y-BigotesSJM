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
export const cambiarMenuAUserLogueado = () => {
    window.location.href = "../../indexLogueado.html";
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

export const cambiarMenuAUserLogout = () => {
    window.location.href = "../../index.html";
};
