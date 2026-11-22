const contenedorPrincipal = document.querySelector("#contenedorPrincipal");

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
};

export const limpiarPrincipal = () => {
    window.location.reload();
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

export const mostrarMenuSegunRol = (rol) => {
    const liPanelAdmin = document.querySelector("#li-panelAdmin");
    const liPersonal = document.querySelector("#li-personal");
    const liTurnos = document.querySelector("#li-turnos");
    const liTareas = document.querySelector("#li-tareas");
    const liGestionAnimales = document.querySelector("#li-gestionAnimales");
    const liInstalaciones = document.querySelector("#li-instalaciones");
    const liChatTeam = document.querySelector("#li-chat");
    const liPreferencias = document.querySelector("#li-preferencias");
    const liHistorial = document.querySelector("#li-historial");
    const liMisAnimales = document.querySelector("#li-misAnimales");

    if (liPanelAdmin) {
        if (rol === "admin") {
            liPanelAdmin.classList.remove("oculto");
        } else {
            liPanelAdmin.classList.add("oculto");
        }
    }

    if (liInstalaciones) {
        if (rol === "admin" || rol === "administrador") {
            liInstalaciones.classList.remove("oculto");
        } else {
            liInstalaciones.classList.add("oculto");
        }
    }

    if (liPersonal) {
        if (rol === "admin" || rol === "veterinario" || rol === "personal") {
            liPersonal.classList.remove("oculto");
        } else {
            liPersonal.classList.add("oculto");
        }
    }

    if (liTurnos) {
        if (rol === "admin" || rol === "veterinario" || rol === "personal") {
            liTurnos.classList.remove("oculto");
        } else {
            liTurnos.classList.add("oculto");
        }
    }

    if (liTareas) {
        if (["admin", "administrador", "veterinario", "personal"].includes(rol)) {
            liTareas.classList.remove("oculto");
        } else {
            liTareas.classList.add("oculto");
        }
    }

    if (liGestionAnimales) {
        if (rol === "admin" || rol === "veterinario" || rol === "personal") {
            liGestionAnimales.classList.remove("oculto");
        } else {
            liGestionAnimales.classList.add("oculto");
        }
    }

    if (liChatTeam) {
        if(rol === "admin" || rol === "veterinario" || rol === "personal"){
            liChatTeam.classList.remove("oculto");
        }else{
            liChatTeam.classList.add("oculto");
        }
    }

    if (liPreferencias) {
        if(rol === "adoptante"){
            liPreferencias.classList.remove("oculto");
        }else{
            liPreferencias.classList.add("oculto");
        }
    }

    if (liHistorial) {
    if (["admin", "administrador", "veterinario", "personal"].includes(rol)) {
        liHistorial.classList.remove("oculto");
    } else {
        liHistorial.classList.add("oculto");
    }
}
    if (liMisAnimales) {
        if(rol === "adoptante"){
            liMisAnimales.classList.remove("oculto");
        }else{
            liMisAnimales.classList.add("oculto");
        }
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

export const pintarTablaUsers = (users) => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.textContent = "Panel de control - Usuarios";
    contenedorPrincipal.append(h2);

    const btnCrear = document.createElement("button");
    btnCrear.className = "btnCrearUser";
    btnCrear.textContent = "Crear usuario";
    contenedorPrincipal.append(btnCrear);

    const tabla = document.createElement("table");
    tabla.className = "tablaAdmin";

    const thead = document.createElement("thead");
    const filaCab = document.createElement("tr");
    ["ID", "Nombre", "Email", "Rol", "Acciones"].forEach((texto) => {
        const th = document.createElement("th");
        th.textContent = texto;
        filaCab.append(th);
    });
    thead.append(filaCab);
    tabla.append(thead);

    const tbody = document.createElement("tbody");

    users.forEach((user) => {
        const fila = document.createElement("tr");

        if (user.deleted_at) {
            fila.className = "filaInactiva";
        }

        [user.id, user.name, user.email, user.rol].forEach((valor) => {
            const td = document.createElement("td");
            td.textContent = valor;
            fila.append(td);
        });

        const celda = document.createElement("td");

        const btnEditar = document.createElement("button");
        btnEditar.className = "btnAdminEditar";
        btnEditar.name = user.id;
        btnEditar.textContent = "Editar";

        const btnAccion = document.createElement("button");
        btnAccion.name = user.id;

        if (user.deleted_at) {
            btnAccion.className = "btnAdminActivar";
            btnAccion.textContent = "Activar";
        } else {
            btnAccion.className = "btnAdminEliminar";
            btnAccion.textContent = "Eliminar";
        }

        celda.append(btnEditar, btnAccion);
        fila.append(celda);
        tbody.append(fila);
    });

    tabla.append(tbody);
    contenedorPrincipal.append(tabla);
};

export const pintarTablaTareas = (tareas, puedeCrear, puedeCambiarEstado) => {
    contenedorPrincipal.innerHTML = "";

    const titulo = document.createElement("h2");
    titulo.textContent = "Gestión de tareas";
    contenedorPrincipal.append(titulo);

    if (puedeCrear) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "btnCrearTarea";
        boton.id = "btnCrearTarea";
        boton.textContent = "Añadir tarea";
        contenedorPrincipal.append(boton);
    }

    const mensaje = document.createElement("p");
    mensaje.id = "mensajeTareas";
    mensaje.setAttribute("role", "alert");
    contenedorPrincipal.append(mensaje);

    const tabla = document.createElement("table");
    tabla.className = "tablaAdmin tablaTareas";
    const cabecera = document.createElement("thead");
    const filaCabecera = document.createElement("tr");
    const columnas = ["ID", "Tipo", "Categoría", "Prioridad", "Animal / instalación", "Trabajadores", "Fecha", "Estado"];
    if (puedeCambiarEstado) columnas.push("Acciones");
    columnas.forEach((columna) => {
        const celda = document.createElement("th");
        celda.textContent = columna;
        filaCabecera.append(celda);
    });
    cabecera.append(filaCabecera);
    tabla.append(cabecera);

    const cuerpo = document.createElement("tbody");
    tareas.forEach((tarea) => {
        const fila = document.createElement("tr");
        const trabajadores = [tarea.trabajador_principal?.nombre, tarea.trabajador_secundario?.nombre]
            .filter(Boolean).join(", ");
        const destino = tarea.animal?.nombre || tarea.instalacion?.zona || "—";
        const categoria = tarea.categoria === "limpieza_general" ? "Limpieza" : tarea.categoria;
        [tarea.id, tarea.tipo_tarea, categoria, tarea.prioridad, destino, trabajadores || "—", tarea.fecha_programada, tarea.estado]
            .forEach((valor) => {
                const celda = document.createElement("td");
                celda.textContent = valor ?? "—";
                fila.append(celda);
            });
        if (puedeCambiarEstado) {
            const celda = document.createElement("td");
            const selector = document.createElement("select");
            selector.className = "estadoTarea";
            selector.dataset.id = tarea.id;
            selector.setAttribute("aria-label", `Estado de la tarea ${tarea.id}`);
            [["pendiente", "Pendiente"], ["en_progreso", "En progreso"], ["finalizada", "Finalizada"]]
                .forEach(([valor, texto]) => {
                    const opcion = document.createElement("option");
                    opcion.value = valor;
                    opcion.textContent = texto;
                    opcion.selected = valor === tarea.estado;
                    if (tarea.tipo_tarea === "veterinario" && tarea.estado === "finalizada" && valor !== "finalizada") opcion.disabled = true;
                    selector.append(opcion);
                });
            selector.dataset.estadoAnterior = tarea.estado;
            celda.append(selector);
            fila.append(celda);
        }
        cuerpo.append(fila);
    });
    tabla.append(cuerpo);
    contenedorPrincipal.append(tabla);
    if (tareas.length === 0) mensaje.textContent = "No hay tareas registradas.";
};

export const pintarTablaTrabajadores = (trabajadores, puedeEditar) => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.textContent = "Personal de la empresa";
    contenedorPrincipal.append(h2);

    if (puedeEditar) {
        const btnCrear = document.createElement("button");
        btnCrear.className = "btnCrearTrabajador";
        btnCrear.textContent = "Añadir trabajador";
        contenedorPrincipal.append(btnCrear);
    }

    const tabla = document.createElement("table");
    tabla.className = "tablaAdmin";

    const thead = document.createElement("thead");
    const filaCab = document.createElement("tr");
    const cabeceras = ["ID", "Nombre", "Email", "Teléfono", "Puesto", "Especialidad", "Disponibilidad", "Estado"];

    if (puedeEditar) {
        cabeceras.push("Acciones");
    }

    cabeceras.forEach((texto) => {
        const th = document.createElement("th");
        th.textContent = texto;
        filaCab.append(th);
    });
    thead.append(filaCab);
    tabla.append(thead);

    const tbody = document.createElement("tbody");

    trabajadores.forEach((trabajador) => {
        const fila = document.createElement("tr");

        if (trabajador.estado === "inactivo") {
            fila.className = "filaInactiva";
        }

        let email = "sin email";
        if (trabajador.user) {
            email = trabajador.user.email;
        }

        let especialidad = "—";
        if (trabajador.especialidad) {
            especialidad = trabajador.especialidad;
        }

        [trabajador.id, trabajador.nombre, email, trabajador.tlf, trabajador.puesto, especialidad, trabajador.disponibilidad, trabajador.estado].forEach((valor) => {
            const td = document.createElement("td");
            td.textContent = valor;
            fila.append(td);
        });

        if (puedeEditar) {
            const celda = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.className = "btnTrabajadorEditar";
            btnEditar.name = trabajador.id;
            btnEditar.textContent = "Editar";

            const btnAccion = document.createElement("button");
            btnAccion.name = trabajador.id;

            if (trabajador.estado === "inactivo") {
                btnAccion.className = "btnTrabajadorActivar";
                btnAccion.textContent = "Activar";
            } else {
                btnAccion.className = "btnTrabajadorDesactivar";
                btnAccion.textContent = "Desactivar";
            }

            celda.append(btnEditar, btnAccion);
            fila.append(celda);
        }

        tbody.append(fila);
    });

    tabla.append(tbody);
    contenedorPrincipal.append(tabla);
};

export const pintarTablaTurnos = (trabajadores, puedeEditar) => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.textContent = "Turnos semanales";
    contenedorPrincipal.append(h2);

    const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
    const nombresDias = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];

    const tabla = document.createElement("table");
    tabla.className = "tablaAdmin";

    const thead = document.createElement("thead");
    const filaCab = document.createElement("tr");

    const thNombre = document.createElement("th");
    thNombre.textContent = "Nombre";
    filaCab.append(thNombre);

    nombresDias.forEach((nombreDia) => {
        const th = document.createElement("th");
        th.textContent = nombreDia;
        filaCab.append(th);
    });

    if (puedeEditar) {
        const thAcciones = document.createElement("th");
        thAcciones.textContent = "Acciones";
        filaCab.append(thAcciones);
    }

    thead.append(filaCab);
    tabla.append(thead);

    const tbody = document.createElement("tbody");

    trabajadores.forEach((trabajador) => {
        const fila = document.createElement("tr");

        const estaEnGris = trabajador.estado !== "activo" || trabajador.disponibilidad !== "disponible";
        if (estaEnGris) {
            fila.className = "filaInactiva";
        }

        const tdNombre = document.createElement("td");
        tdNombre.textContent = trabajador.nombre + " (" + trabajador.puesto + ")";
        fila.append(tdNombre);

        dias.forEach((dia) => {
            const celda = document.createElement("td");

            const turno = trabajador.turnos.find((t) => t.dia_semana === dia);

            if (turno) {
                celda.textContent = turno.horario_inicio + "-" + turno.horario_fin;
            } else {
                celda.textContent = "Libre";
                celda.classList.add("celdaLibre");
            }

            fila.append(celda);
        });

        if (puedeEditar) {
            const celda = document.createElement("td");

            if (!estaEnGris) {
                const btnEditar = document.createElement("button");
                btnEditar.className = "btnTurnosEditar";
                btnEditar.name = trabajador.id;
                btnEditar.textContent = "Editar horarios";
                celda.append(btnEditar);
            } else {
                let estadoTexto = "No disponible";

                if (trabajador.estado === "inactivo") {
                    estadoTexto = "Desactivado";
                } else if (trabajador.disponibilidad === "vacaciones") {
                    estadoTexto = "Vacaciones";
                } else if (trabajador.disponibilidad === "baja") {
                    estadoTexto = "Baja";
                }

                celda.textContent = estadoTexto;
                celda.classList.add("celdaLibre");
            }

            fila.append(celda);
        }

        tbody.append(fila);
    });

    tabla.append(tbody);
    contenedorPrincipal.append(tabla);
};

export const pintarTarjetasAnimales = (animales, rol, miTrabajadorId) => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.textContent = "Gestión de animales";
    contenedorPrincipal.append(h2);

    const rejilla = document.createElement("div");
    rejilla.className = "rejillaAnimales";

    if (animales.length === 0) {
        const p = document.createElement("p");
        p.textContent = "No hay animales en este momento.";
        rejilla.append(p);
        contenedorPrincipal.append(rejilla);
        return;
    }

    animales.forEach((animal) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjetaAnimal";

        const esMacho = animal.sexo && animal.sexo.toLowerCase() === "macho";
        const iconoSexo = esMacho ? "fa-solid fa-mars" : "fa-solid fa-venus";
        const textoSexo = esMacho ? "Macho" : "Hembra";
        const claseSexo = esMacho ? "badgeMacho" : "badgeHembra";

        let claseEstado = "estadoDisponible";
        let textoEstado = "Disponible";

        if (animal.estado_actual === "adoptado") {
            claseEstado = "estadoAdoptado";
            textoEstado = "Adoptado";
        } else if (animal.estado_actual === "tratamiento" || animal.estado_actual === "proceso") {
            claseEstado = "estadoTratamiento";
            textoEstado = "Proceso de adopción";
        } else if (animal.estado_actual === "enfermo") {
            claseEstado = "estadoEnfermo";
            textoEstado = "En tratamiento";
        }

        const imagenSrc = animal.fotografia || "./src/assets/logo.png";

        const contenedorImagen = document.createElement("div");
        contenedorImagen.className = "contenedorImagenAnimal";

        const img = document.createElement("img");
        img.src = imagenSrc;
        img.alt = animal.nombre;
        contenedorImagen.append(img);

        const badgeEstado = document.createElement("div");
        badgeEstado.className = "badgeEstadoFlotante " + claseEstado;

        const punto = document.createElement("span");
        punto.className = "puntoIndicador";

        const textoBadge = document.createElement("span");
        textoBadge.className = "textoBadge";
        textoBadge.textContent = textoEstado;

        badgeEstado.append(punto, textoBadge);
        contenedorImagen.append(badgeEstado);
        tarjeta.append(contenedorImagen);

        const pie = document.createElement("div");
        pie.className = "pieTarjeta";

        const nombre = document.createElement("span");
        nombre.className = "nombreAnimal";
        nombre.textContent = animal.nombre;
        pie.append(nombre);

        const badgeSexo = document.createElement("div");
        badgeSexo.className = "badgeSexo " + claseSexo;

        const icono = document.createElement("i");
        icono.className = iconoSexo;

        badgeSexo.append(icono);
        badgeSexo.append(" " + textoSexo);
        pie.append(badgeSexo);

        const botones = document.createElement("div");
        botones.className = "botonesTarjetaAnimal";

        const btnFicha = document.createElement("button");
        btnFicha.className = "botonFicha btnFichaGestion";
        btnFicha.name = animal.id;
        btnFicha.textContent = "Ficha";
        botones.append(btnFicha);

        if (rol === "admin") {
            const btnAsociar = document.createElement("button");
            btnAsociar.className = "btnAsociarVets";
            btnAsociar.name = animal.id;
            btnAsociar.textContent = "Asociar vets";
            botones.append(btnAsociar);

            animal.veterinarios.forEach((vet) => {
                const btnQuitar = document.createElement("button");
                btnQuitar.className = "btnDesasociarVet";
                btnQuitar.name = animal.id;
                btnQuitar.dataset.vetId = vet.id;
                btnQuitar.title = "Quitar a " + vet.nombre;
                btnQuitar.textContent = "Desvincular";
                botones.append(btnQuitar);
            });
        }

        if (rol === "veterinario" && miTrabajadorId) {
            const estaAsociado = animal.veterinarios.some((v) => v.id === miTrabajadorId);

            if (estaAsociado) {
                const btnDesasociar = document.createElement("button");
                btnDesasociar.className = "btnDesasociarVet";
                btnDesasociar.name = animal.id;
                btnDesasociar.dataset.vetId = miTrabajadorId;
                btnDesasociar.textContent = "Desvincularme";
                botones.append(btnDesasociar);
            }
        }

        pie.append(botones);
        tarjeta.append(pie);
        rejilla.append(tarjeta);
    });

    contenedorPrincipal.append(rejilla);
};

export const pintarHome = () => {
    contenedorPrincipal.innerHTML = "";

    const hero = document.createElement("section");
    hero.className = "seccionHero";

    const contenidoHero = document.createElement("div");
    contenidoHero.className = "contenidoHero";

    const h1 = document.createElement("h1");
    h1.textContent = "Protectora de Animales ";

    const resaltado = document.createElement("span");
    resaltado.className = "resaltado";
    resaltado.textContent = "Patas y Bigotes";

    h1.append(resaltado);

    const subtitulo = document.createElement("p");
    subtitulo.className = "subtituloHero";
    subtitulo.textContent = "Damos una segunda oportunidad a los animales que más lo necesitan. Rescatamos, rehabilitamos y encontramos hogares responsables donde reine el amor incondicional.";

    const acciones = document.createElement("div");
    acciones.className = "accionesHero";

    const botonMatch = document.createElement("a");
    botonMatch.href = "#";
    botonMatch.id = "btn-hero-match";
    botonMatch.className = "botonHeroPrimario";

    const iconoMatch = document.createElement("i");
    iconoMatch.className = "fa-solid fa-heart-circle-plus";
    botonMatch.append(iconoMatch);
    botonMatch.append(" Conoce a nuestros animales");

    const botonColaborar = document.createElement("a");
    botonColaborar.href = "#";
    botonColaborar.id = "btn-hero-dar-adopcion";
    botonColaborar.className = "botonHeroSecundario";

    const iconoColaborar = document.createElement("i");
    iconoColaborar.className = "fa-solid fa-hand-holding-heart";
    botonColaborar.append(iconoColaborar);
    botonColaborar.append(" ¿Cómo colaborar?");

    acciones.append(botonMatch, botonColaborar);
    contenidoHero.append(h1, subtitulo, acciones);
    hero.append(contenidoHero);

    const nosotros = document.createElement("section");
    nosotros.className = "seccionNosotros";

    const h2Nosotros = document.createElement("h2");
    h2Nosotros.textContent = "Nuestra Labor";

    const rejilla = document.createElement("div");
    rejilla.className = "rejillaTarjetas";

    const tarjetas = [
        { icono: "fa-solid fa-shield-cat", titulo: "Rescate y Salud", texto: "Brindamos atención veterinaria integral, refugio seguro y rehabilitación física y emocional a cada rescate." },
        { icono: "fa-solid fa-handshake", titulo: "Adopciones Seguras", texto: "Estudiamos cada proceso de compatibilidad para garantizar un match perfecto y duradero entre familia y mascota." },
        { icono: "fa-solid fa-users", titulo: "Comunidad Activa", texto: "Un espacio gestionado por personal, voluntarios y administradores unidos por el bienestar animal." }
    ];

    tarjetas.forEach((datos) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjetaCaracteristica";

        const icono = document.createElement("i");
        icono.className = datos.icono;

        const h3 = document.createElement("h3");
        h3.textContent = datos.titulo;

        const p = document.createElement("p");
        p.textContent = datos.texto;

        tarjeta.append(icono, h3, p);
        rejilla.append(tarjeta);
    });

    nosotros.append(h2Nosotros, rejilla);

    const impacto = document.createElement("section");
    impacto.className = "seccionImpacto";

    const caja = document.createElement("div");
    caja.className = "cajaImpacto";

    const h3Impacto = document.createElement("h3");
    h3Impacto.textContent = "¿Quieres formar parte de nuestra familia?";

    const pImpacto = document.createElement("p");
    pImpacto.textContent = "Regístrate en nuestra plataforma para gestionar tus solicitudes de adopción, hacer seguimiento o colaborar como voluntario.";

    const botonRegistro = document.createElement("button");
    botonRegistro.className = "botonImpactoRegistro";
    botonRegistro.textContent = "Únete a Patas y Bigotes";

    botonRegistro.addEventListener("click", () => {
        const modal = document.querySelector("#modalRegister");
        if (modal) {
            modal.showModal();
        }
    });

    caja.append(h3Impacto, pImpacto, botonRegistro);
    impacto.append(caja);

    contenedorPrincipal.append(hero, nosotros, impacto);
};

export const pintarAdopcion = () => {
    if (!contenedorPrincipal) return;
    contenedorPrincipal.innerHTML = "";

    contenedorPrincipal.innerHTML = `
        <section class="seccionHeroAdopcion">
            <h1>Nuestros Animales en Adopción</h1>
            <p>Conoce a los animales disponibles en nuestra protectora y filtra por especie, tamaño y estado.</p>
        </section>

        <section class="panelFiltrosAnimales" id="panelFiltrosAnimales">
            <button type="button" id="btnToggleFiltros" class="btnToggleFiltros">
                <span><i class="fa-solid fa-sliders"></i> Filtros</span>
                <i class="fa-solid fa-chevron-down"></i>
            </button>

            <div class="contenidoFiltros" id="contenidoFiltros">
                <fieldset class="grupoFiltro">
                    <legend>Especie</legend>
                    <label><input type="checkbox" name="filtroEspecie" value="perro"> Perro</label>
                    <label><input type="checkbox" name="filtroEspecie" value="gato"> Gato</label>
                    <label><input type="checkbox" name="filtroEspecie" value="conejo"> Conejo</label>
                    <label><input type="checkbox" name="filtroEspecie" value="ave"> Ave</label>
                    <label><input type="checkbox" name="filtroEspecie" value="otro"> Otro</label>
                </fieldset>

                <fieldset class="grupoFiltro">
                    <legend>Tamaño</legend>
                    <label><input type="checkbox" name="filtroTamano" value="pequeno"> Pequeño</label>
                    <label><input type="checkbox" name="filtroTamano" value="mediano"> Mediano</label>
                    <label><input type="checkbox" name="filtroTamano" value="grande"> Grande</label>
                </fieldset>

                <fieldset class="grupoFiltro">
                    <legend>Estado</legend>
                    <label><input type="checkbox" name="filtroEstado" value="disponible"> Disponible</label>
                    <label><input type="checkbox" name="filtroEstado" value="tratamiento">Tratamiento / Enfermo</label>
                    <label><input type="checkbox" name="filtroEstado" value="proceso"> Proceso de adopción</label>
                </fieldset>

                <button type="button" id="btnLimpiarFiltros" class="btnCancelarRegister">Limpiar filtros</button>
            </div>
        </section>

        <section class="rejillaAnimales" id="rejillaAnimales"></section>
    `;
};

export const pintarInstalaciones = () => {
    if (!contenedorPrincipal) return;
    contenedorPrincipal.innerHTML = `
        <section class="seccionInstalaciones">
            <div class="cabeceraInstalaciones">
                <h1>Instalaciones</h1>
                <button type="button" class="btnCrearInstalacion oculto" id="btnVerAnimalesPendientes">
                    <i class="fa-solid fa-plus"></i> Ver animales pendientes
                </button>
                <button type="button" class="btnCrearInstalacion oculto" id="btnAbrirFormularioInstalacion">
                    <i class="fa-solid fa-plus"></i> Crear instalación
                </button>
            </div>
            <p id="mensajeCargaInstalaciones" class="mensajeFormularioInstalacion" role="alert"></p>
            <section id="panelAnimalesPendientes" class="panelAnimalesPendientes oculto" aria-labelledby="tituloAnimalesPendientes">
                <h2 id="tituloAnimalesPendientes">Animales pendientes de zona</h2>
                <div id="listaAnimalesPendientes"></div>
            </section>
            <div class="rejillaInstalaciones" id="rejillaInstalaciones"></div>
        </section>
    `;
};

export const pintarMatch = () => {
    if (!contenedorPrincipal) return;
    contenedorPrincipal.innerHTML = "";

    contenedorPrincipal.innerHTML = `
        <section class="seccionHeroMatch">
            <h1>Tus Matches</h1>
            <p>Estos son los animales disponibles que mejor encajan con tus preferencias de adopción.</p>
        </section>

        <section class="rejillaAnimales" id="rejillaMatches"></section>
    `;
};

export const pintarTarjetasMatch = (animales) => {
    const rejillaMatch = document.getElementById("rejillaMatches");

    if (!rejillaMatch) return;

    rejillaMatch.innerHTML = "";

    if (animales.length === 0) {
        const p = document.createElement("p");
        p.textContent = "Por ahora no hay animales disponibles que coincidan con tus preferencias. Puedes actualizarlas en la sección MIS PREFERENCIAS.";
        rejillaMatch.append(p);
        return;
    }

    animales.forEach((animal) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "tarjetaAnimal";

        const esMacho = animal.sexo && animal.sexo.toLowerCase() === "macho";
        const iconoSexo = esMacho
            ? '<i class="fa-solid fa-mars"></i>'
            : '<i class="fa-solid fa-venus"></i>';
        const textoSexo = esMacho ? `Macho ${iconoSexo}` : `Hembra ${iconoSexo}`;
        const claseSexo = esMacho ? "badgeMacho" : "badgeHembra";

        const imagenSrc = animal.fotografia || "./src/assets/logo.png";

        tarjeta.innerHTML = `
            <div class="contenedorImagenAnimal">
                <img src="${imagenSrc}" alt="${animal.nombre}">
            </div>
            <div class="pieTarjeta">
                <span class="nombreAnimal">${animal.nombre}</span>
                <div class="badgeSexo ${claseSexo}">${textoSexo}</div>
                <div class="botonesTarjetaAnimal">
                    <button class="botonFicha" data-id="${animal.id}">
                        <i class="fas fa-notes-medical"></i>Ficha
                    </button>
                    <button class="botonAdoptar" data-id="${animal.id}">
                        <i class="fa-solid fa-hand-holding-heart"></i>Adoptar
                    </button>
                </div>
            </div>
        `;

        rejillaMatch.append(tarjeta);
    });
};

export const pintarDarAdopcion = () => {
    if (!contenedorPrincipal) return;
    contenedorPrincipal.innerHTML = "";

    contenedorPrincipal.innerHTML = `
        <section class="seccionFormularioContenedor">
            <form action="" class="formDarAdopcion" id="formDarAdopcion">
                <div class="grupoFormulario">
                    <h3>1. Información Básica</h3>
                    <div class="filaDoble">
                        <div class="campoForm">
                            <label for="nombreAnimal">Nombre del animal *</label>
                            <input type="text" id="nombreAnimal" name="nombreAnimal" placeholder="Ej. Luna" required>
                        </div>
                        <div class="campoForm">
                            <label for="especieAnimal">Especie *</label>
                            <select name="especieAnimal" id="especieAnimal" required>
                                <option value="" disabled selected>-- Seleccione una especie --</option>
                                <option value="perro">Perro</option>
                                <option value="gato">Gato</option>
                                <option value="conejo">Conejo</option>
                                <option value="ave">Ave</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>
                    </div>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="razaAnimal">Raza</label>
                            <input type="text" id="razaAnimal" name="razaAnimal"
                                placeholder="Ej. Mestizo / Común europeo">
                        </div>
                        <div class="campoForm">
                            <label for="edadAnimal">Edad aproximada *</label>
                            <input type="number" name="edadAnimal" id="edadAnimal" min="0" max="30" step="0.1"
                                placeholder="En años" required>
                        </div>
                        <div class="campoForm">
                            <label for="sexoAnimal">Sexo *</label>
                            <select name="sexoAnimal" id="sexoAnimal" required>
                                <option value="" disabled selected>-- Seleccionar --</option>
                                <option value="macho">Macho</option>
                                <option value="hembra">Hembra</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>2. Aspecto Físico y Salud</h3>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="tamanoAnimal">Tamaño</label>
                            <select name="tamanoAnimal" id="tamanoAnimal">
                                <option value="pequeno">Pequeño (menos de 10kg)</option>
                                <option value="mediano" selected>Mediano (10kg - 25kg)</option>
                                <option value="grande">Grande (más de 25kg)</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="pesoAnimal">Peso (kg)</label>
                            <input type="number" step="0.1" id="pesoAnimal" name="pesoAnimal" placeholder="Ej. 12.5">
                        </div>
                        <div class="campoForm">
                            <label for="vacunadoAnimal">¿Está vacunado?</label>
                            <select name="vacunadoAnimal" id="vacunadoAnimal">
                                <option value="si">Sí</option>
                                <option value="no">No</option>
                                <option value="no_sabe">No lo sé</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="esterilizadoAnimal">¿Está esterilizado?</label>
                            <select name="esterilizadoAnimal" id="esterilizadoAnimal">
                                <option value="si">Sí</option>
                                <option value="no">No</option>
                                <option value="no_sabe">No lo sé</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>3. Carácter, Historia y Fotografías</h3>
                    <div class="filaDoble">
                        <div class="campoForm">
                            <label for="fechaEntrada">Fecha de entrada *</label>
                            <input type="date" id="fechaEntrada" name="fechaEntrada" required>
                        </div>
                        <div class="campoForm">
                            <label for="fotosAnimal">Fotografías del animal</label>
                            <input type="file" id="fotosAnimal" name="fotosAnimal" accept="image/*" multiple>
                        </div>
                    </div>

                    <div class="campoForm">
                        <label for="personalidadAnimal">Personalidad / Comportamiento</label>
                        <textarea id="personalidadAnimal" name="personalidadAnimal" rows="3"
                            placeholder="¿Cómo es con otros animales, niños, personas desconocidas? ¿Es activo o tranquilo?"></textarea>
                    </div>

                    <div class="campoForm">
                        <label for="motivoAdopcion">Motivo por el que se da en adopción / Entrada *</label>
                        <textarea id="motivoAdopcion" name="motivoAdopcion" rows="2" required
                            placeholder="Breve explicación de la situación actual del animal..."></textarea>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>4. ¿Cómo es este animal?</h3>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="caracterAnimal">Carácter</label>
                            <select name="caracterAnimal" id="caracterAnimal">
                                <option value="" selected>No especificado</option>
                                <option value="tranquilo">Tranquilo</option>
                                <option value="jugueton">Juguetón</option>
                                <option value="activo">Activo</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="energiaAnimal">Nivel de energía</label>
                            <select name="energiaAnimal" id="energiaAnimal">
                                <option value="" selected>No especificado</option>
                                <option value="baja">Baja</option>
                                <option value="media">Media</option>
                                <option value="alta">Alta</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="compatibleNinos">¿Compatible con niños?</label>
                            <select name="compatibleNinos" id="compatibleNinos">
                                <option value="" selected>No se sabe</option>
                                <option value="si">Sí</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                    </div>
                    <div class="filaDoble">
                        <div class="campoForm">
                            <label for="compatibleOtrosAnimales">¿Compatible con otros animales?</label>
                            <select name="compatibleOtrosAnimales" id="compatibleOtrosAnimales">
                                <option value="" selected>No se sabe</option>
                                <option value="si">Sí</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="requiereJardin">¿Necesita jardín o espacio exterior?</label>
                            <select name="requiereJardin" id="requiereJardin">
                                <option value="" selected>No se sabe</option>
                                <option value="si">Sí</option>
                                <option value="no">No</option>
                            </select>
                        </div>
                    </div>
                </div>

                <p id="mensajeErrorDarAdopcion" class="mensajeError oculto"
                    style="color: red; font-size: 0.85rem; margin-top: 10px;"></p>

                <div class="accionesFormulario">
                    <button type="submit" class="botonEnviarFormulario">Publicar Solicitud de Adopción</button>
                </div>
            </form>
        </section>
    `;
};

export const pintarFormularioPreferencias = (preferencias) => {
    if (!contenedorPrincipal) return;
    contenedorPrincipal.innerHTML = "";

    contenedorPrincipal.innerHTML = `
        <section class="seccionHeroPreferencias">
            <h1>Mis Preferencias de Adopción</h1>
            <p>Cuéntanos qué encaja contigo y lo tendremos en cuenta para encontrar tu match perfecto.</p>
        </section>

        <section class="seccionFormularioContenedor">
            <form id="formPreferencias" class="formPreferencias">
                <div class="grupoFormulario">
                    <h3>1. El animal</h3>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="especiePreferencias">Especie</label>
                            <select id="especiePreferencias" name="especie">
                                <option value="" selected>Cualquiera</option>
                                <option value="perro">Perro</option>
                                <option value="gato">Gato</option>
                                <option value="conejo">Conejo</option>
                                <option value="ave">Ave</option>
                                <option value="otro">Otro</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="tamanoPreferencias">Tamaño</label>
                            <select id="tamanoPreferencias" name="tamano">
                                <option value="" selected>Cualquiera</option>
                                <option value="pequeno">Pequeño</option>
                                <option value="mediano">Mediano</option>
                                <option value="grande">Grande</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="caracterPreferencias">Carácter</label>
                            <select id="caracterPreferencias" name="caracter">
                                <option value="" selected>Cualquiera</option>
                                <option value="tranquilo">Tranquilo</option>
                                <option value="jugueton">Juguetón</option>
                                <option value="activo">Activo</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>2. Tu vivienda</h3>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="tipoViviendaPreferencias">Tipo de vivienda</label>
                            <select id="tipoViviendaPreferencias" name="tipoVivienda">
                                <option value="" selected>Cualquiera</option>
                                <option value="piso">Piso</option>
                                <option value="casa">Casa</option>
                                <option value="chalet">Chalet</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="tamanoViviendaPreferencias">Tamaño de la vivienda</label>
                            <select id="tamanoViviendaPreferencias" name="tamanoVivienda">
                                <option value="" selected>Cualquiera</option>
                                <option value="pequena">Pequeña</option>
                                <option value="mediana">Mediana</option>
                                <option value="grande">Grande</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="jardinPreferencias">¿Tienes jardín o espacio exterior?</label>
                            <select id="jardinPreferencias" name="jardin">
                                <option value="no" selected>No</option>
                                <option value="si">Sí</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>3. Tu día a día</h3>
                    <div class="filaDoble">
                        <div class="campoForm">
                            <label for="tiempoDisponiblePreferencias">Tiempo disponible para cuidados y paseos</label>
                            <select id="tiempoDisponiblePreferencias" name="tiempoDisponible">
                                <option value="" selected>Cualquiera</option>
                                <option value="poco">Poco</option>
                                <option value="medio">Medio</option>
                                <option value="mucho">Mucho</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="nivelActividadPreferencias">Nivel de actividad de la familia</label>
                            <select id="nivelActividadPreferencias" name="nivelActividad">
                                <option value="" selected>Cualquiera</option>
                                <option value="bajo">Bajo</option>
                                <option value="medio">Medio</option>
                                <option value="alto">Alto</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>4. Tu hogar</h3>
                    <div class="filaTriple">
                        <div class="campoForm">
                            <label for="ninosPreferencias">¿Hay niños en casa?</label>
                            <select id="ninosPreferencias" name="ninos">
                                <option value="no" selected>No</option>
                                <option value="si">Sí</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="otrosAnimalesPreferencias">¿Hay otros animales en casa?</label>
                            <select id="otrosAnimalesPreferencias" name="otrosAnimales">
                                <option value="no" selected>No</option>
                                <option value="si">Sí</option>
                            </select>
                        </div>
                        <div class="campoForm">
                            <label for="necesidadesEspecialesPreferencias">¿Necesidades médicas o especiales?</label>
                            <select id="necesidadesEspecialesPreferencias" name="necesidadesEspeciales">
                                <option value="no" selected>No</option>
                                <option value="si">Sí</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div class="grupoFormulario">
                    <h3>5. Experiencia y convivencia</h3>
                    <div class="campoForm">
                        <label for="experienciaPreferencias">Experiencia previa con animales</label>
                        <select id="experienciaPreferencias" name="experiencia">
                            <option value="" selected>Cualquiera</option>
                            <option value="ninguna">Ninguna</option>
                            <option value="algo">Algo</option>
                            <option value="mucha">Mucha</option>
                        </select>
                    </div>
                    <div class="campoForm">
                        <label for="restriccionesPreferencias">Restricciones de convivencia</label>
                        <textarea id="restriccionesPreferencias" name="restricciones" rows="3"
                            placeholder="Ej. Alérgicos al plumaje, no queremos que entre en la cocina..."></textarea>
                    </div>
                </div>

                <p id="mensajePreferencias" style="color: red; font-size: 0.85rem; display: none;"></p>

                <div class="accionesFormularioPreferencias">
                    <button type="submit" id="btnActualizarPreferencias" class="botonPreferencias">Actualizar preferencias</button>
                    <button type="button" id="btnReiniciarPreferencias" class="botonPreferencias botonReiniciarPreferencias">Reiniciar preferencias</button>
                </div>
            </form>
        </section>
    `;

    const form = contenedorPrincipal.querySelector("#formPreferencias");

    if (!form) return;

    if (preferencias) {
        const asignarSelect = (selector, valor) => {
            if (!valor) return;
            const campo = form.querySelector(selector);
            if (campo) {
                campo.value = valor;
            }
        };

        const asignarSiNo = (selector, valor) => {
            const campo = form.querySelector(selector);
            if (campo) {
                campo.value = valor ? "si" : "no";
            }
        };

        asignarSelect("#especiePreferencias", preferencias.especie);
        asignarSelect("#tamanoPreferencias", preferencias.tamano);
        asignarSelect("#caracterPreferencias", preferencias.caracter);
        asignarSelect("#tipoViviendaPreferencias", preferencias.tipo_vivienda);
        asignarSelect("#tamanoViviendaPreferencias", preferencias.tamano_vivienda);
        asignarSiNo("#jardinPreferencias", preferencias.jardin);
        asignarSelect("#tiempoDisponiblePreferencias", preferencias.tiempo_disponible);
        asignarSelect("#nivelActividadPreferencias", preferencias.nivel_actividad);
        asignarSiNo("#ninosPreferencias", preferencias.ninos);
        asignarSiNo("#otrosAnimalesPreferencias", preferencias.otros_animales);
        asignarSiNo("#necesidadesEspecialesPreferencias", preferencias.necesidades_especiales);
        asignarSelect("#experienciaPreferencias", preferencias.experiencia);

        if (preferencias.restricciones_convivencia) {
            const campo = form.querySelector("#restriccionesPreferencias");
            if (campo) {
                campo.value = preferencias.restricciones_convivencia;
            }
        }
    }
};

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

export const iniciarMenuResponsive = () => {
    const btnHamburguesa = document.querySelector("#btnHamburguesa");
    const menuNav = document.querySelector("#menuNav");
    const fondoMenuMovil = document.querySelector("#fondoMenuMovil");

    if (!btnHamburguesa || !menuNav || !fondoMenuMovil) return;

    const alternarMenu = () => {
        menuNav.classList.toggle("abierto");
        fondoMenuMovil.classList.toggle("abierto");
    };

    const cerrarMenu = () => {
        menuNav.classList.remove("abierto");
        fondoMenuMovil.classList.remove("abierto");
    };

    btnHamburguesa.addEventListener("click", alternarMenu);
    fondoMenuMovil.addEventListener("click", cerrarMenu);

    menuNav.querySelectorAll("a, button").forEach((elemento) => {
        elemento.addEventListener("click", () => {
            if (window.innerWidth <= 900) {
                cerrarMenu();
            }
        });
    });
};

const ETIQUETAS_TIPO_HISTORIAL = {
    entrada: "Entrada",
    vacunacion: "Vacunación",
    desparasitacion: "Desparasitación",
    revision: "Revisión",
    enfermedad: "Enfermedad",
    incidencia: "Incidencia",
    solicitud_adopcion: "Solicitud de adopción",
    adopcion: "Adopción",
};

const crearFilaHistorial = (reg) => {
    const fila = document.createElement("tr");

    const nombreAnimal = reg.animal ? reg.animal.nombre : "Desconocido";
    const tipoLegible = ETIQUETAS_TIPO_HISTORIAL[reg.tipo] || reg.tipo || "—";
    const detallesClinicos = [
        reg.diagnostico ? `Diag: ${reg.diagnostico}` : "",
        reg.tratamiento ? `Trat: ${reg.tratamiento}` : "",
    ].filter(Boolean).join(" | ") || "—";
    const nombreResponsable = reg.trabajador ? `${reg.trabajador.nombre} (${reg.trabajador.puesto})` : "—";

    [reg.fecha || "—", nombreAnimal, tipoLegible, reg.descripcion || "—", detallesClinicos, nombreResponsable].forEach((valor) => {
        const td = document.createElement("td");
        td.textContent = valor;
        fila.append(td);
    });

    return fila;
};

export const pintarFilasHistorial = (registros) => {
    const tbody = document.querySelector("#cuerpoTablaHistorial");
    const msgVacio = document.querySelector("#mensajeSinResultadosHistorial");
    const tabla = document.querySelector("#tablaHistorialClinico");

    if (!tbody || !msgVacio || !tabla) return;

    tbody.innerHTML = "";

    if (!registros || registros.length === 0) {
        tabla.style.display = "none";
        msgVacio.style.display = "block";
        return;
    }

    tabla.style.display = "";
    msgVacio.style.display = "none";

    registros.forEach((reg) => {
        tbody.append(crearFilaHistorial(reg));
    });
};

export const pintarHistorialClinico = (registros, puedeCrear) => {
    contenedorPrincipal.innerHTML = "";

    const h2 = document.createElement("h2");
    h2.textContent = "Historial Clínico de la Protectora";
    contenedorPrincipal.append(h2);

    if (puedeCrear) {
        const btnCrear = document.createElement("button");
        btnCrear.type = "button";
        btnCrear.id = "btnNuevoHistorial";
        btnCrear.className = "btnNuevoHistorial";
        btnCrear.textContent = "+ Añadir acontecimiento";
        contenedorPrincipal.append(btnCrear);
    }

    const barraFiltros = document.createElement("div");
    barraFiltros.id = "barraFiltrosHistorial";
    barraFiltros.className = "barraFiltrosHistorial";
    barraFiltros.innerHTML = `
        <div class="campoFiltroHistorial">
            <label for="filtroTipoHistorial">Tipo de acontecimiento:</label>
            <select id="filtroTipoHistorial">
                <option value="">Todos los tipos</option>
                <option value="entrada">Entrada</option>
                <option value="vacunacion">Vacunación</option>
                <option value="desparasitacion">Desparasitación</option>
                <option value="revision">Revisión</option>
                <option value="enfermedad">Enfermedad</option>
                <option value="incidencia">Incidencia</option>
                <option value="solicitud_adopcion">Solicitud de adopción</option>
                <option value="adopcion">Adopción</option>
            </select>
        </div>

        <button type="button" id="btnLimpiarFiltrosHistorial" class="btnCancelarRegister">
            Limpiar
        </button>
    `;
    contenedorPrincipal.append(barraFiltros);

    const msgVacio = document.createElement("p");
    msgVacio.id = "mensajeSinResultadosHistorial";
    msgVacio.textContent = "No existen resultados para ese filtro.";
    msgVacio.style.display = "none";
    contenedorPrincipal.append(msgVacio);

    const tabla = document.createElement("table");
    tabla.id = "tablaHistorialClinico";
    tabla.className = "tablaAdmin";

    const thead = document.createElement("thead");
    const filaCab = document.createElement("tr");
    ["Fecha", "Animal", "Tipo", "Descripción", "Diagnóstico / Tratamiento", "Responsable"].forEach((texto) => {
        const th = document.createElement("th");
        th.textContent = texto;
        filaCab.append(th);
    });
    thead.append(filaCab);
    tabla.append(thead);

    const tbody = document.createElement("tbody");
    tbody.id = "cuerpoTablaHistorial";
    tabla.append(tbody);

    contenedorPrincipal.append(tabla);

    pintarFilasHistorial(registros);
};

export const pintarChat = (nombreUser, idUser) => {
    contenedorPrincipal.innerHTML = "";
    contenedorPrincipal.innerHTML = `
    <section class="tarjeta">
      <h1>Chat de la protectora</h1>
      <p id="estado" class="estado">Desconectado</p>
      <label for="salaChat">Sala:</label>
      <select id="salaChat"></select>
      <ul id="chat" class="mensajes"></ul>
      <form id="formularioChat" class="formulario">
        <span id="usuario"></span>
        <input id="mensaje" placeholder="Escribe algo...">
        <button id="enviar" type="submit">Enviar</button>
      </form>
    </section>`;
}

export const pintarMensaje = (autor, texto) => {
  const chat = document.querySelector("#chat");
  if (!chat) {
    return;
  }

  const li = document.createElement("li");

  const spanAutor = document.createElement("span");
  spanAutor.className = "autor";
  spanAutor.textContent = autor + ": ";

  li.append(spanAutor, texto);
  chat.append(li);
}

