const API = "http://127.0.0.1:8000/api";

const peticion = async (ruta, token, opciones = {}) => {
  if (!token?.token) throw new Error("Debes iniciar sesión.");

  const respuesta = await fetch(`${API}${ruta}`, {
    ...opciones,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Bearer ${token.token}`,
    },
  });
  const resultado = await respuesta.json();
  if (!respuesta.ok) {
    throw new Error(resultado.Error || resultado.message || `Error HTTP: ${respuesta.status}`);
  }
  return resultado.data;
};

export const obtenerTareas = (token) => peticion("/tareas", token);
export const obtenerOpciones = (token) => peticion("/tareas/opciones", token);
export const obtenerAnimales = (token) => peticion("/animales", token);
export const obtenerInstalaciones = (token) => peticion("/instalaciones", token);
export const crearTarea = (datos, token) => peticion("/tareas", token, {
  method: "POST",
  body: JSON.stringify(datos),
});
export const cambiarEstado = (id, estado, token) => peticion(`/tareas/${id}/estado`, token, {
  method: "PATCH",
  body: JSON.stringify({ estado }),
});
