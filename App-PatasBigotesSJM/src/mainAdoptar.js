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

      // Normalizar sexo (Macho / Hembra)
      const sexoTexto = animal.sexo ? animal.sexo.toUpperCase() : "MACHO";

      // Determinar clase del indicador circular según el estado
      let claseEstado = "estadoDisponible";
      if (animal.estado_actual === "adoptado") claseEstado = "estadoAdoptado";
      if (animal.estado_actual === "tratamiento")
        claseEstado = "estadoTratamiento";

      // Imagen por defecto si no se adjuntó
      const imagenSrc = animal.fotografia || "../../src/assets/logo.png";

      // Estructura idéntica al diseño de Figma
      tarjeta.innerHTML = `
                <div class="cabeceraTarjeta">
                    <span class="etiquetaSexo">${sexoTexto}</span>
                    <span class="indicadorEstado ${claseEstado}" title="Estado: ${animal.estado_actual || "disponible"}"></span>
                </div>
                <div class="contenedorImagenAnimal">
                    <img src="${imagenSrc}" alt="${animal.nombre}">
                </div>
                <div class="pieTarjeta">
                    <span class="nombreAnimal">${animal.nombre}</span>
                    <button class="botonFicha" disabled title="Disponible en la Historia 2">Ficha</button>
                </div>
            `;

      rejillaAnimales.appendChild(tarjeta);
    });
  }
});
