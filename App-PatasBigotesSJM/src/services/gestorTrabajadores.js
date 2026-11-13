import { Trabajador } from "../models/trabajador";

export const obtenerTrabajadores = async (userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch("http://127.0.0.1:8001/api/admin/obtenerTrabajadores", {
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
    console.error("Error al obtener los trabajadores:", error);
    return false;
  }
};

export const subirFotoTrabajador = async (archivo) => {
  try {
    const datos = new FormData();
    datos.append("image", archivo);

    const respuesta = await fetch("http://127.0.0.1:8001/api/subirImagen", {
      method: "POST",
      body: datos,
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok || !resultado.url) {
      return null;
    }

    return resultado.url;
  } catch (error) {
    console.error("Error al subir la foto del trabajador:", error);
    return null;
  }
};

export const crearTrabajador = async (datos, userToken, urlFoto) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const nuevoTrabajador = new Trabajador(
      datos.nombre,
      datos.tlf,
      datos.puesto,
      datos.especialidad,
      datos.disponibilidad,
      datos.estado,
    );

    let especialidad = nuevoTrabajador.especialidad;
    if (especialidad === "") {
      especialidad = null;
    }

    const objetoParaEnviar = {
      nombre: nuevoTrabajador.nombre,
      email: datos.email,
      password: datos.password,
      tlf: nuevoTrabajador.tlf,
      puesto: nuevoTrabajador.puesto,
      especialidad: especialidad,
      disponibilidad: nuevoTrabajador.disponibilidad,
      estado: nuevoTrabajador.estado,
    };

    if (urlFoto) {
      objetoParaEnviar.foto_perfil = urlFoto;
    }

    const respuesta = await fetch("http://127.0.0.1:8001/api/admin/crearTrabajador", {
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
    console.error("Error al crear el trabajador:", error);
    return false;
  }
};

export const editarTrabajador = async (idTrabajador, datos, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const trabajadorEditado = new Trabajador(
      datos.nombre,
      datos.tlf,
      datos.puesto,
      datos.especialidad,
      datos.disponibilidad,
      datos.estado,
    );

    let especialidad = trabajadorEditado.especialidad;
    if (especialidad === "") {
      especialidad = null;
    }

    const objetoParaEnviar = {
      nombre: trabajadorEditado.nombre,
      tlf: trabajadorEditado.tlf,
      puesto: trabajadorEditado.puesto,
      especialidad: especialidad,
      disponibilidad: trabajadorEditado.disponibilidad,
      estado: trabajadorEditado.estado,
    };

    if (datos.foto_perfil) {
      objetoParaEnviar.foto_perfil = datos.foto_perfil;
    }

    const respuesta = await fetch(`http://127.0.0.1:8001/api/admin/editarTrabajador/${idTrabajador}`, {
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
    console.error("Error al editar el trabajador:", error);
    return false;
  }
};

export const activarTrabajador = async (idTrabajador, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(`http://127.0.0.1:8001/api/admin/activarTrabajador/${idTrabajador}`, {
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
    console.error("Error al activar el trabajador:", error);
    return false;
  }
};

export const desactivarTrabajador = async (idTrabajador, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(`http://127.0.0.1:8001/api/admin/desactivarTrabajador/${idTrabajador}`, {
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
    console.error("Error al desactivar el trabajador:", error);
    return false;
  }
};
