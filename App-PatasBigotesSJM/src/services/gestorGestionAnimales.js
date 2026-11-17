export const obtenerAnimales = async (userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch("http://127.0.0.1:8000/api/admin/obtenerAnimales", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (datos.data) {
      return datos;
    }

    return false;
  } catch (error) {
    console.error("Error al obtener los animales:", error);
    return false;
  }
};

export const asociarVeterinarios = async (idAnimal, idTrabajador, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const cuerpo = JSON.stringify({
      idTrabajador: idTrabajador,
    });

    const respuesta = await fetch(`http://127.0.0.1:8000/api/admin/asociarVeterinarios/${idAnimal}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: cuerpo,
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al asociar el veterinario:", error);
    return false;
  }
};

export const desasociarVeterinariano = async (idAnimal, idTrabajador, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(
      `http://127.0.0.1:8000/api/admin/desasociarVeterinariano/${idAnimal}/${idTrabajador}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al desasociar el veterinario:", error);
    return false;
  }
};

export const cambiarEstadoAnimal = async (idAnimal, estado, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const cuerpo = JSON.stringify({
      estado: estado,
    });

    const respuesta = await fetch(`http://127.0.0.1:8000/api/admin/cambiarEstadoAnimal/${idAnimal}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: cuerpo,
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al cambiar el estado del animal:", error);
    return false;
  }
};
