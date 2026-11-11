const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

// export const pintarCargando = () => {
//     contenedorPrincipal.innerHTML = "";

//     const h2 = document.createElement("h2");
//     h2.innerText = "Cargando..."
//     contenedorPrincipal.append(h2);
// }

export const pintarCargando = () => {
    const mensajeError = document.querySelector("#mensajeErrorDarAdopcion");
    if (mensajeError) {
        mensajeError.textContent = "Guardando animal en el servidor...";
        mensajeError.style.color = "red";
        mensajeError.style = "font-weight:bold";
        mensajeError.style.display = "block";
    }
};

export const pintarCargandoEnBoton = (boton, textoCargando) => {
    if (boton) {
        boton.disabled = true;
        boton.dataset.textoOriginal = boton.innerText;
        boton.innerText = textoCargando;
    }
};

export const restaurarBoton = (boton) => {
    if (boton && boton.dataset.textoOriginal) {
        boton.disabled = false;
        boton.innerText = boton.dataset.textoOriginal;
    }
};

export const pintarError = () => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.style = "color:red";
    h2.innerText = "No se ha podido registrar el usuario...";
    contenedorPrincipal.appendChild(h2);
}

// export const limpiarPrincipal = () => {
//     contenedorPrincipal.innerHTML = "";
// }

export const limpiarPrincipal = () => {
    // En lugar de borrar todo y dejarlo en blanco, recargamos o redirigimos al home
    window.location.reload()
};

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
        elementoError.style.color = "red";
        elementoError.style.display = "block";
    }
};

export const pintarMensajeModal = (elemento, mensaje, exito) => {
    if (elemento) {
        elemento.textContent = mensaje;
        elemento.style.color = exito ? "green" : "red";
        elemento.style.display = "block";
    }
};

export const limpiarErrorModal = (elementoError) => {
    if (elementoError) {
        elementoError.textContent = "";
        elementoError.style.color = "red";
        elementoError.style.display = "none";
    }
};

// Actualiza TODAS las imgs de perfil (cualquier <img> con la clase "fotoPerfil")
// y el avatar del menú: con foto borra el icono y pinta la img; sin foto, al revés
export const actualizarFotosEnPagina = (url) => {
    document.querySelectorAll(".fotoPerfil").forEach((img) => {
        if (url) {
            img.src = url;
        }
    });

    const boton = document.querySelector("#btn-editUser");
    if (!boton) return;

    let icono = boton.querySelector("i");
    let img = boton.querySelector("img");

    if (url) {
        if (icono) {
            icono.remove();
        }
        if (!img) {
            img = document.createElement("img");
            img.id = "fotoPerfilMenu";
            img.className = "fotoPerfil fotoPerfilMenu";
            img.alt = "foto de perfil";
            boton.append(img);
        }
        img.src = url;
    } else {
        if (img) {
            img.remove();
        }
        if (!icono) {
            icono = document.createElement("i");
            icono.className = "fa-regular fa-circle-user";
            boton.append(icono);
        }
    }
};


