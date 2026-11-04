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

    if (contenedorPrincipal) {
        contenedorPrincipal.innerHTML = "";
    }

    const header = document.querySelector("#menuNav");
    if (!header) {
        console.error("No se encontró el header");
        return;
    }

    header.innerHTML = `
        <div class="conLogo">
            <div class="imgLogo">
                <img src="./src/assets/logo.webp" alt="logo de la app" class="logo">
            </div>
            <div class="textTituloApp">
                <span class="tituloName">Patas & Bigotes</span>
            </div>
        </div>

        <nav>
            <ul>
                <li>
                    <a href="./inicio.html">
                        <i class="fa-solid fa-house"></i>
                        <span>Home</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-book"></i>
                        <span>Resumen</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-paw"></i>
                        <span>Animales</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-hand-holding-heart"></i>
                        <span>Dar en adopción</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-users"></i>
                        <span>Personal</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-building"></i>
                        <span>Instalaciones</span>
                    </a>
                </li>
                <li>
                    <a href="#">
                        <i class="fa-solid fa-heart-circle-plus"></i>
                        <span>Match</span>
                    </a>
                </li>
            </ul>
        </nav>

        <div>
            <i class="fa-regular fa-circle-user"></i>
            <a class="btn-logout" id="btn-logout" title="Cerrar sesión">
                <i class="fa-solid fa-arrow-right-from-bracket"></i>
            </a>
        </div>
    `;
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
