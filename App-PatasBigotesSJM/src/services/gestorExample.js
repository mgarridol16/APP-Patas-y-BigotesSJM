import { exampleOBJ } from "../models/ObjectExample.js";
import { examplesOBJ } from "../data/objestsExamples.js";



export const esTareaValida = (dato) =>
  dato !== null &&
  typeof dato === "object" &&
  !Array.isArray(dato) &&
  Number.isInteger(dato.idTarea) &&
  typeof dato.nombre === "string" &&
  dato.nombre.trim() !== "" &&
  ["baja", "media", "alta"].includes(dato.prioridad) &&
  (dato.fechaVencimiento === null ||
    (typeof dato.fechaVencimiento === "string" &&
      new Date(dato.fechaVencimiento).getTime() ===
        new Date(dato.fechaVencimiento).getTime())) &&
  typeof dato.hecha === "boolean";


export const subirTareasLocalStorage = () => {
  try {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  } catch (error) {
    console.error("No se pudieron guardar las tareas:", error);
  }
};

export const recuperarTareasDeStorage = () => {
  const texto = localStorage.getItem("tareas");
  if (texto === null) return [];

  try {
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos) || !datos.every(esTareaValida)) {
      return [];
    }

    return datos.map(
      (d) =>
        new Tarea(
          d.nombre,
          d.prioridad,
          d.fechaVencimiento,
          d.idTarea,
          d.hecha,
          d.fechaCreacion,
        ),
    );
  } catch (error) {
    console.error("Error al recuperar las tareas:", error);
    return [];
  }
};

export const cargarTareas = (nuevas) => {
  tareas.push(...nuevas);
};

export const addTareas = (nombreTarea, fechaVencimiento, prioridad) => {
  const nombre = nombreTarea.trim();
  if (nombre === "") {
    return false;
  }
  if (tareas.some((t) => t.nombre.toLowerCase() === nombre.toLowerCase())) {
    return false;
  }
  tareas.push(new Tarea(nombre, prioridad, fechaVencimiento));
  subirTareasLocalStorage();
  return true;
};




