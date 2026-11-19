import { recuperarTokenYidDeStorage } from "./gestorLoginRegi";

export const registrarAnimalEnBackend = async (datosAnimal) => {
  try {
    const datosSesion = recuperarTokenYidDeStorage();

    if (!datosSesion || !datosSesion.token) {
      throw new Error("No hay una sesión activa. Debes iniciar sesión.");
    }

    const respuesta = await fetch("http://127.0.0.1:8000/api/animales/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${datosSesion.token}`
      },
      body: JSON.stringify(datosAnimal),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const resultado = await respuesta.json();
    return resultado;
  } catch (error) {
    console.error("No se pudo registrar el animal:", error.message);
    return null;
  }
};
