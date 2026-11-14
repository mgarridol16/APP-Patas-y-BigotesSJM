import { Turno } from "../models/turno";

export const obtenerTurnos = async (userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch("http://127.0.0.1:8001/api/admin/obtenerTurnos", {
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
      return datos.data;
    }

    return false;
  } catch (error) {
    console.error("Error al obtener los turnos:", error);
    return false;
  }
};

export const asignarTurno = async (datosTurno, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const turno = new Turno(
      datosTurno.personal_id,
      datosTurno.dia_semana,
      datosTurno.horario_inicio,
      datosTurno.horario_fin
    );

    const cuerpo = JSON.stringify({
      personal_id: turno.personalId,
      dia_semana: turno.diaSemana,
      horario_inicio: turno.horarioInicio,
      horario_fin: turno.horarioFin,
    });

    const respuesta = await fetch("http://127.0.0.1:8001/api/admin/asignarTurno", {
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
    console.error("Error al asignar el turno:", error);
    return false;
  }
};

export const editarTurno = async (idTurno, datosTurno, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const turno = new Turno(
      null,
      datosTurno.dia_semana,
      datosTurno.horario_inicio,
      datosTurno.horario_fin
    );

    const cuerpo = JSON.stringify({
      dia_semana: turno.diaSemana,
      horario_inicio: turno.horarioInicio,
      horario_fin: turno.horarioFin,
    });

    const respuesta = await fetch(`http://127.0.0.1:8001/api/admin/editarTurno/${idTurno}`, {
      method: "PATCH",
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
    console.error("Error al editar el turno:", error);
    return false;
  }
};

export const eliminarTurno = async (idTurno, userToken) => {
  try {
    const token = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(token)) {
      return false;
    }

    const respuesta = await fetch(`http://127.0.0.1:8001/api/admin/eliminarTurno/${idTurno}`, {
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
    console.error("Error al eliminar el turno:", error);
    return false;
  }
};
