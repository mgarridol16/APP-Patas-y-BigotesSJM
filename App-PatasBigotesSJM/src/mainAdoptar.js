import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

let animalesCargados = [];
let animalEnEdicion = null; // Esta forma de controlarlo lo he reciclado del proyecto de Life OS

export async function cargarVistaAdopcion() {
  mostrarUI.pintarAdopcion();

  const rejillaAnimales = document.getElementById("rejillaAnimales");
  if (!rejillaAnimales) return;

  configurarEventosFiltros();

  try {
    // Petición GET al controlador de Laravel para obtener los animales reales de la BD
    const respuesta = await fetch("http://127.0.0.1:8000/api/animales/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const resultado = await respuesta.json();
    animalesCargados = resultado.data || [];

    aplicarFiltros();
  } catch (error) {
    console.error("Error al cargar los animales:", error);
    rejillaAnimales.innerHTML =
      "<p>No se han podido cargar los animales desde el servidor.</p>";
  }
}

function configurarEventosFiltros() {
  const btnToggleFiltros = document.getElementById("btnToggleFiltros");
  const contenidoFiltros = document.getElementById("contenidoFiltros");

  if (btnToggleFiltros && contenidoFiltros) {
    btnToggleFiltros.addEventListener("click", () => {
      const estaAbierto = contenidoFiltros.classList.toggle("abierto");
      btnToggleFiltros.setAttribute("aria-expanded", String(estaAbierto));
    });
  }

  const panelFiltros = document.getElementById("panelFiltrosAnimales");
  if (panelFiltros) {
    panelFiltros.addEventListener("change", (event) => {
      if (event.target && event.target.type === "checkbox") {
        aplicarFiltros();
      }
    });
  }

  const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");
  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.addEventListener("click", () => {
      document
        .querySelectorAll(
          '#panelFiltrosAnimales input[type="checkbox"]:checked',
        )
        .forEach((chk) => {
          chk.checked = false;
        });
      aplicarFiltros();
    });
  }
}

function aplicarFiltros() {
  const especiesSeleccionadas = [
    ...document.querySelectorAll('input[name="filtroEspecie"]:checked'),
  ].map((chk) => chk.value.toLowerCase().trim());

  const tamanosSeleccionados = [
    ...document.querySelectorAll('input[name="filtroTamano"]:checked'),
  ].map((chk) => chk.value.toLowerCase().trim());

  const estadosSeleccionados = [
    ...document.querySelectorAll('input[name="filtroEstado"]:checked'),
  ].map((chk) => chk.value.toLowerCase().trim());

  const animalesFiltrados = animalesCargados.filter((animal) => {
    const estadoAnimal = (animal.estado_actual || "").toLowerCase().trim();
    
    if (estadoAnimal === "adoptado" || estadoAnimal === "fallecido"){
      return false;
    }
    
    const especieAnimal = (animal.especie || "").toLowerCase().trim();
    const tamanoAnimal = (animal.tamano || "").toLowerCase().trim();

    const cumpleEspecie =
      especiesSeleccionadas.length === 0 ||
      especiesSeleccionadas.includes(especieAnimal);

    const cumpleTamano =
      tamanosSeleccionados.length === 0 ||
      tamanosSeleccionados.includes(tamanoAnimal);

    const cumpleEstado =
      estadosSeleccionados.length === 0 ||
      estadosSeleccionados.includes(estadoAnimal);

    return cumpleEspecie && cumpleTamano && cumpleEstado;
  });

  renderizarTarjetas(animalesFiltrados);
}

function renderizarTarjetas(lista) {
  const rejillaAnimales = document.getElementById("rejillaAnimales");
  if (!rejillaAnimales) return;

  rejillaAnimales.innerHTML = "";

  if (lista.length === 0) {
    rejillaAnimales.innerHTML =
      "<p>No hay animales que coincidan con los filtros seleccionados.</p>";
    return;
  }

  lista.forEach((animal) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjetaAnimal";

    // Comprobar si es macho o hembra
    const esMacho = animal.sexo && animal.sexo.toLowerCase() === "macho";
    const iconoSexo = esMacho
      ? '<i class="fa-solid fa-mars"></i>'
      : '<i class="fa-solid fa-venus"></i>';
    const textoSexo = esMacho ? `Macho ${iconoSexo}` : `Hembra ${iconoSexo}`;
    const claseSexo = esMacho ? "badgeMacho" : "badgeHembra";

    // Determinar estado
    let claseEstado = "estadoDisponible";
    let textoEstado = "Disponible";

    if (animal.estado_actual === "adoptado") {
      claseEstado = "estadoAdoptado";
      textoEstado = "Adoptado";
    } else if (
      animal.estado_actual === "tratamiento" ||
      animal.estado_actual === "proceso"
    ) {
      claseEstado = "estadoTratamiento";
      textoEstado = "Proceso de adopción";
    } else if (animal.estado_actual === "enfermo") {
      claseEstado = "estadoEnfermo";
      textoEstado = "En tratamiento";
    }

    const imagenSrc = animal.fotografia || "./src/assets/logo.png";

    tarjeta.innerHTML = `
      <div class="contenedorImagenAnimal">
          <img src="${imagenSrc}" alt="${animal.nombre}">
          <div class="badgeEstadoFlotante ${claseEstado}">
              <span class="puntoIndicador"></span>
              <span class="textoBadge">${textoEstado}</span>
          </div>
      </div>
      <div class="pieTarjeta">
          <span class="nombreAnimal">${animal.nombre}</span>
          <div class="badgeSexo ${claseSexo}">${textoSexo}</div>
          <button class="botonFicha" data-id="${animal.id}">
              <i class="fas fa-notes-medical"></i>Ficha
          </button>
      </div>
    `;

    const botonFicha = tarjeta.querySelector(".botonFicha");
    botonFicha.addEventListener("click", () => {
      abrirFichaAnimal(animal);
    });

    rejillaAnimales.appendChild(tarjeta);
  });
}

export async function abrirFichaAnimal(animal) {
  const modal = document.querySelector("#modalFichaAnimal");
  if (!modal) return;

  document.querySelector("#vistaLecturaFicha").style.display = "block";
  document.querySelector("#formEditarAnimal").style.display = "none";

  document.querySelector("#fichaNombre").textContent =
    animal.nombre || "No especificado";
  document.querySelector("#fichaEspecie").textContent =
    animal.especie || "No especificado";
  document.querySelector("#fichaRaza").textContent = animal.raza || "Mestizo";
  document.querySelector("#fichaEdad").textContent = animal.edad || "-";
  document.querySelector("#fichaSexo").textContent = animal.sexo || "-";
  document.querySelector("#fichaTamano").textContent = animal.tamano || "-";
  document.querySelector("#fichaPeso").textContent = animal.peso || "-";
  document.querySelector("#fichaFecha").textContent =
    animal.fecha_entrada || "-";
  document.querySelector("#fichaMotivo").textContent =
    animal.motivo_entrada || "Sin especificar";
  document.querySelector("#fichaPersonalidad").textContent =
    animal.personalidad || "Sin especificar";

  const contenedorBotonEditar = document.querySelector("#contenedorBotonEditar");
  contenedorBotonEditar.innerHTML = "";

  try {
    const datosSesion = gestorLoginRegi.recuperarTokenYidDeStorage();
    // console.log("1. Datos de sesión recuperados:", datosSesion);

    if (datosSesion && datosSesion.token) {
      const datosUser =
        await gestorLoginRegi.obtenerDatosUserLogueado(datosSesion);
      // console.log("2. Objeto completo recibido de obtenerDatosUserLogueado:", datosUser);

      // Verificamos si el rol viene anidado (ej: datosUser.data.rol) o directo (datosUser.rol)
      const rolUsuario =
        datosUser?.rol || datosUser?.data?.rol || datosUser?.role;
      // console.log("3. Rol detectado:", rolUsuario);

      if (
        rolUsuario &&
        (rolUsuario.toLowerCase() === "personal" ||
          rolUsuario.toLowerCase() === "veterinario" ||
          rolUsuario.toLowerCase() === "admin")
      ) {
        // console.log("4. ¡Permiso concedido! Creando botón de edición...");
        const btnEditar = document.createElement("button");
        btnEditar.type = "button";
        btnEditar.className = "botonEnviarFormulario";
        btnEditar.textContent = "Editar Ficha";

        btnEditar.style.width = "100%";
        btnEditar.style.marginTop = "10px";

        btnEditar.addEventListener("click", () => {
          iniciarEdicionAnimal(animal);
        });

        contenedorBotonEditar.appendChild(btnEditar);
      } else {
        // console.log("5. El usuario está logueado pero su rol no coincide con los permitidos.");
      }
    } else {
      // console.log("6. No hay sesión activa o falta el token.");
    }
  } catch (error) {
    console.error("¡Error crítico en la comprobación de permisos!:", error);
  }

  modal.showModal();
}

// Esta parte es para modificar la ficha, no solo para poder verla, usa de base la anterior
// pero está ampliada
function iniciarEdicionAnimal(animal) {
  animalEnEdicion = animal;
  document.querySelector("#vistaLecturaFicha").style.display = "none";
  const formEdicion = document.querySelector("#formEditarAnimal");
  formEdicion.style.display = "block";

  document.querySelector("#nombreAnimalEdit").value = animal.nombre || "";
  document.querySelector("#razaAnimalEdit").value = animal.raza || "";
  document.querySelector("#pesoAnimalEdit").value = animal.peso || "";
  document.querySelector("#personalidadAnimalEdit").value =
    animal.personalidad || "";
}

document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "btnCancelarEdicionAnimal") {
    document.querySelector("#formEditarAnimal").style.display = "none";
    document.querySelector("#vistaLecturaFicha").style.display = "block";
  }

  if (
    e.target &&
    (e.target.id === "btn-match" || e.target.closest("#btn-match"))
  ) {
    e.preventDefault();
    cargarVistaAdopcion();
  }

  if (
    e.target &&
    (e.target.id === "btn-hero-match" || e.target.closest("#btn-hero-match"))
  ) {
    e.preventDefault();
    cargarVistaAdopcion();
  }

  if (e.target && e.target.id === "btnCerrarModalFicha") {
    document.querySelector("#modalFichaAnimal").close();
  }
});

document.addEventListener("submit", async (e) => {
  if (e.target && e.target.id === "formEditarAnimal") {
    e.preventDefault();
    const errorP = document.querySelector("#mensajeErrorEdicionAnimal");
    errorP.style.display = "none";

    const datosSesion = gestorLoginRegi.recuperarTokenYidDeStorage();
    if (!datosSesion || !datosSesion.token) return;

    if (!animalEnEdicion || !animalEnEdicion.id) {
      console.error("Error: No hay un animal cargado en edición o falta el ID.");
      errorP.textContent = "Error interno: No se identifica al animal a editar.";
      errorP.style.display = "block";
      return;
    }

    let urlFotografia = animalEnEdicion.fotografia;
    const inputFoto = document.querySelector("#fotoAnimalEdit");

    if (inputFoto.files && inputFoto.files.length > 0) {
      const formDataFoto = new FormData();
      formDataFoto.append("image", inputFoto.files[0]);

      try {
        const respFoto = await fetch("http://127.0.0.1:8000/api/subirImagen", {
          method: "POST",
          body: formDataFoto,
        });
        const resJson = await respFoto.json();
        if (!respFoto.ok)
          throw new Error(resJson.error || "Error al subir la imagen");
        urlFotografia = resJson.url;
      } catch (err) {
        console.error(err);
        errorP.textContent = "Error al subir la nueva imagen.";
        errorP.style.display = "block";
        return;
      }
    }

    // Datos actualizados que enviaremos a Laravel
    const datosActualizados = {
      nombre: document.querySelector("#nombreAnimalEdit").value.trim(),
      especie: animalEnEdicion.especie,
      raza: document.querySelector("#razaAnimalEdit").value.trim() || "Mestizo",
      edad: animalEnEdicion.edad,
      sexo: animalEnEdicion.sexo,
      tamano: animalEnEdicion.tamano,
      peso: Number(document.querySelector("#pesoAnimalEdit").value),
      estado_actual: document.querySelector("#estadoAnimalEdit").value,
      personalidad: document.querySelector("#personalidadAnimalEdit").value.trim(),
      motivo_entrada: animalEnEdicion.motivo_entrada,
      fotografia: urlFotografia,
    };

    // console.log("Enviando actualización para el animal ID:", animalEnEdicion.id);
    // console.log("Datos enviados:", datosActualizados);

    try {
      const respuesta = await fetch(
        `http://127.0.0.1:8000/api/animales/${animalEnEdicion.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${datosSesion.token}`,
          },
          body: JSON.stringify(datosActualizados),
        },
      );

      if (!respuesta.ok) {
        const errorData = await respuesta.json();
        console.error("Error de validación del servidor en PUT:", errorData);
        throw new Error("Error en el servidor al actualizar");
      }

      const resultadoPut = await respuesta.json();
      const animalActualizado = resultadoPut.data || {
        ...animalEnEdicion,
        ...datosActualizados,
      };

      animalesCargados = animalesCargados.map((item) =>
        item.id === animalActualizado.id ? animalActualizado : item,
      );

      document.querySelector("#modalFichaAnimal").close();
      animalEnEdicion = null;
      aplicarFiltros();
    } catch (err) {
      console.error(err);
      errorP.textContent = "No se pudieron guardar los cambios.";
      errorP.style.display = "block";
    }
  }
});
