import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";
import { cargarVistaAdopcion } from "./mainAdoptar";

document.addEventListener("click", (event) => {
    const disparador = event.target.closest("#btn-dar-adopcion, #btn-hero-dar-adopcion");
    if (disparador) {
        event.preventDefault();
        mostrarUI.pintarDarAdopcion();
    }
});

document.addEventListener("submit", async (event) => {
    const formDarAdopcion = event.target;
    if (!formDarAdopcion || formDarAdopcion.id !== "formDarAdopcion") return;

    event.preventDefault();
    const mensajeError = document.querySelector("#mensajeErrorDarAdopcion");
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

    // Validación de campos obligatorios requeridos
    if (!nombre || !especie || !sexo || !edad || !fechaEntrada || !motivoEntrada) {
        mostrarUI.pintarErrorModal(mensajeError, "Por favor, completa todos los campos obligatorios (*).");
        return;
    }

    mostrarUI.pintarCargando();

    // Sube la imagen a cloudinary si se pone una al dar de alta los animales
    let urlFotografia = null;
    const inputFoto = document.querySelector("#fotosAnimal");

    if (inputFoto && inputFoto.files && inputFoto.files.length > 0) {
        const formDataFoto = new FormData();
        formDataFoto.append("image", inputFoto.files[0]);

        try {
            const respuestaFoto = await fetch("http://127.0.0.1:8000/api/subirImagen", {
                method: "POST",
                body: formDataFoto
            });

            const resultadoFoto = await respuestaFoto.json();
            if (!respuestaFoto.ok) {
                throw new Error(resultadoFoto.error || "Error al subir la imagen a Cloudinary.");
            }
            urlFotografia = resultadoFoto.url;
        } catch (error) {
            console.error("Error subiendo la imagen:", error);
            mostrarUI.pintarErrorModal(mensajeError, "Error al subir la imagen. Inténtalo de nuevo.");
            return;
        }
    }

    
    let compatibleNinos = null;
    if (formData.get("compatibleNinos") === "si") {
        compatibleNinos = true;
    }
    if (formData.get("compatibleNinos") === "no") {
        compatibleNinos = false;
    }

    let compatibleOtrosAnimales = null;
    if (formData.get("compatibleOtrosAnimales") === "si") {
        compatibleOtrosAnimales = true;
    }
    if (formData.get("compatibleOtrosAnimales") === "no") {
        compatibleOtrosAnimales = false;
    }

    let requiereJardin = null;
    if (formData.get("requiereJardin") === "si") {
        requiereJardin = true;
    }
    if (formData.get("requiereJardin") === "no") {
        requiereJardin = false;
    }

    // Construcción del objeto para enviar al backend
    const objetoAnimal = {
        nombre: nombre,
        especie: especie,
        raza: formData.get("razaAnimal")?.toLowerCase().trim() || "mestizo",
        edad: Number(edad),
        sexo: sexo,
        tamano: formData.get("tamanoAnimal") || "mediano",
        peso: Number(formData.get("pesoAnimal")) || 0,
        vacunado: formData.get("vacunadoAnimal"),
        esterilizado: formData.get("esterilizadoAnimal"),
        estadoActual: formData.get("estadoAnimal") || "disponible",
        fecha_entrada: fechaEntrada,
        personalidad: formData.get("personalidadAnimal")?.trim(),
        motivo_entrada: motivoEntrada,
        fotografia: urlFotografia,
        caracter: formData.get("caracterAnimal") || null,
        nivel_energia: formData.get("energiaAnimal") || null,
        compatible_ninos: compatibleNinos,
        compatible_otros_animales: compatibleOtrosAnimales,
        requiere_jardin: requiereJardin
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

        formDarAdopcion.reset();
        await cargarVistaAdopcion();
        const aviso = document.createElement("p");
        aviso.setAttribute("role", "status");
        aviso.textContent = "Animal registrado. Está pendiente de asignación a una zona.";
        document.querySelector("#contenedorPrincipal")?.prepend(aviso);

    } catch (error) {
        console.error("No se pudo dar de alta el animal:", error);
        mostrarUI.pintarErrorModal(mensajeError, "Error al registrar el animal en el servidor.");
    }
});
