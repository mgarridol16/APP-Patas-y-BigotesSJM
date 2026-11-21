export const obtenerHistoriales = async (userToken, animalId = null) => {
  try {
    const token = userToken.token;
    const url = animalId
      ? `http://127.0.0.1:8000/api/admin/historiales?animal_id=${animalId}`
      : "http://127.0.0.1:8000/api/admin/historiales";

    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
    const resultado = await respuesta.json();
    return resultado.data || [];
  } catch (error) {
    console.error("Error al obtener el historial:", error);
    return false;
  }
};

export const crearHistorial = async (datos, userToken) => {
  try {
    const token = userToken.token;
    const respuesta = await fetch("http://127.0.0.1:8000/api/admin/historiales", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(datos),
    });

    const resultado = await respuesta.json();
    if (!respuesta.ok) {
      throw new Error(resultado.message || `Error HTTP: ${respuesta.status}`);
    }
    return resultado.data;
  } catch (error) {
    console.error("Error al registrar en el historial:", error);
    return { error: error.message };
  }
};