document.addEventListener("DOMContentLoaded", async () => {
  const rejillaAnimales = document.getElementById("rejillaAnimales");

  if (!rejillaAnimales) return;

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
    const animales = resultado.data || [];

    renderizarTarjetas(animales);
  } catch (error) {
    console.error("Error al cargar los animales:", error);
    rejillaAnimales.innerHTML =
      "<p>No se han podido cargar los animales desde el servidor.</p>";
  }

  function renderizarTarjetas(lista) {
    rejillaAnimales.innerHTML = "";

    if (lista.length === 0) {
      rejillaAnimales.innerHTML =
        "<p>No hay animales dados de alta actualmente.</p>";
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

      const imagenSrc = animal.fotografia || "../../src/assets/logo.png";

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
});

function abrirFichaAnimal(animal) {
  const modal = document.querySelector("#modalFichaAnimal");
  if (!modal) return;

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

  modal.showModal();
}

document.addEventListener("DOMContentLoaded", () => {
  const btnCerrar = document.querySelector("#btnCerrarModalFicha");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", () => {
      document.querySelector("#modalFichaAnimal").close();
    });
  }
});
