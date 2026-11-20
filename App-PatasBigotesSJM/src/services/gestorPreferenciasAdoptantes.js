import { PreferenciaAdoptante } from "../models/preferenciaAdoptante";

export const obtenerPreferencias = async (userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch("http://127.0.0.1:8000/api/preferencias/obtenerPreferencias", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const resultado = await respuesta.json();

    return resultado.data;
  } catch (error) {
    console.error("Error al obtener las preferencias:", error);
    return false;
  }
};

export const actualizarPreferencias = async (datos, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const preferencias = new PreferenciaAdoptante(
      datos.especie,
      datos.tamano,
      datos.tipoVivienda,
      datos.tamanoVivienda,
      datos.jardin,
      datos.tiempoDisponible,
      datos.nivelActividad,
      datos.ninos,
      datos.otrosAnimales,
      datos.experiencia,
      datos.necesidadesEspeciales,
      datos.caracter,
      datos.restriccionesConvivencia,
    );

    const objetoParaEnviar = {
      especie: preferencias.especie,
      tamano: preferencias.tamano,
      tipo_vivienda: preferencias.tipoVivienda,
      tamano_vivienda: preferencias.tamanoVivienda,
      jardin: preferencias.jardin,
      tiempo_disponible: preferencias.tiempoDisponible,
      nivel_actividad: preferencias.nivelActividad,
      ninos: preferencias.ninos,
      otros_animales: preferencias.otrosAnimales,
      experiencia: preferencias.experiencia,
      necesidades_especiales: preferencias.necesidadesEspeciales,
      caracter: preferencias.caracter,
      restricciones_convivencia: preferencias.restriccionesConvivencia,
    };

    const respuesta = await fetch("http://127.0.0.1:8000/api/preferencias/actualizarPreferencias", {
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
    console.error("Error al actualizar las preferencias:", error);
    return false;
  }
};
