export const obtenerUsuarios = async (userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch("http://127.0.0.1:8000/api/admin/obtenerUsers", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error al obtener los usuarios:", error);
    return false;
  }
};

export const editarUserAdmin = async (idUser, datos, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const objetoParaEnviar = {
      name: datos.name || null,
      rol: datos.rol,
    };

    const respuesta = await fetch(`http://127.0.0.1:8000/api/admin/editarUser/${idUser}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(objetoParaEnviar),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error al editar el usuario:", error);
    return false;
  }
};

export const activarUser = async (idUser, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(`http://127.0.0.1:8000/api/admin/darAlta/${idUser}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al activar el usuario:", error);
    return false;
  }
};

export const crearUser = async (datos, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const objetoParaEnviar = {
      name: datos.name,
      email: datos.email,
      password: datos.password,
      rol: datos.rol,
    };

    const respuesta = await fetch("http://127.0.0.1:8000/api/admin/crearUser", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(objetoParaEnviar),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error("Error al crear el usuario:", error);
    return false;
  }
};

export const desactivarUser = async (idUser, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(`http://127.0.0.1:8000/api/admin/desactivarUser/${idUser}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    return true;
  } catch (error) {
    console.error("Error al desactivar el usuario:", error);
    return false;
  }
};
