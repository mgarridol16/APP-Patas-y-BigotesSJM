import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";

const formDarAdopcion = document.querySelector("#formDarAdopcion");
const mensajeError = document.querySelector("#mensajeErrorDarAdopcion");

if (formDarAdopcion) {
    formDarAdopcion.addEventListener("submit", async (event) => {
        event.preventDefault();
        mostrarUI.limpiarErrorModal(mensajeError);

        const datosSesion = gestorLoginRegi.recuperarTokenYidDeStorage();
        if (!datosSesion || !datosSesion.token) {
            mostrarUI.pintarErrorModal(mensajeError, "Debes iniciar sesión para registrar un animal.");
            return;
        }

        const formData = new FormData(formDarAdopcion);

        // Extracción de datos del formulario original
        const nombre = formData.get("nombreAnimal")?.trim();
        const especie = formData.get("especieAnimal");
        const sexo = formData.get("sexoAnimal");
        const edad = formData.get("edadAnimal");
        const fechaEntrada = formData.get("fechaEntrada");
        const motivoEntrada = formData.get("motivoAdopcion")?.trim();

        // Validación de campos obligatorios requeridos por la HU-01
        if (!nombre || !especie || !sexo || !edad || !fechaEntrada || !motivoEntrada) {
            mostrarUI.pintarErrorModal(mensajeError, "Por favor, completa todos los campos obligatorios (*).");
            return;
        }

        mostrarUI.pintarCargando();

        // Construcción del objeto para enviar al backend en Laravel
        const objetoAnimal = {
            nombre: nombre,
            especie: especie,
            raza: formData.get("razaAnimal")?.trim() || "Mestizo",
            edad: Number(edad),
            sexo: sexo,
            tamano: formData.get("tamanoAnimal") || "mediano",
            peso: Number(formData.get("pesoAnimal")) || 0,
            vacunado: formData.get("vacunadoAnimal"),
            esterilizado: formData.get("esterilizadoAnimal"),
            estadoActual: formData.get("estadoAnimal") || "disponible",
            fecha_entrada: fechaEntrada,
            personalidad: formData.get("personalidadAnimal")?.trim(),
            motivo_entrada: motivoEntrada
        };

        try {
            const respuesta = await fetch("http://127.0.0.1:8000/api/animales/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${datosSesion.token}`
                },
                body: JSON.stringify(objetoAnimal)
            });

            if (!respuesta.ok) {
                const errorData = await respuesta.json();
                console.error("Detalles del error de validación de Laravel:", errorData);
                throw new Error(`Error HTTP: ${respuesta.status}`);
            }

            const resultado = await respuesta.json();
            console.log("Animal registrado en BD:", resultado);

            formDarAdopcion.reset();
            alert("¡Animal dado de alta correctamente!");
            window.location.href = "./adoptar.html";

        } catch (error) {
            console.error("No se pudo dar de alta el animal:", error);
            mostrarUI.pintarErrorModal(mensajeError, "Error al registrar el animal en el servidor.");
        }
    });
}