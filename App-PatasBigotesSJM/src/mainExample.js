import * as gestorTareas from "./services/gestorTareas.js";
import * as mostrarUI from "./ui/mostrarUI.js";

const modal = document.querySelector("#modalTarea");
const btnNuevaTarea = document.querySelector("#btnAddTarea");
const btnCancelar = document.querySelector("#btnCancelar");
const form = document.querySelector("#formTarea");


let idTareaEditar = null;

const pintarTareas = () => {
  mostrarUI.actualizarPorcentaje(gestorTareas.obtenerTodasTareas());
  mostrarUI.pintarTodasTareas(gestorTareas.obtenerTodasTareas());
};

gestorTareas.cargarTareas(gestorTareas.recuperarTareasDeStorage());
pintarTareas();


btnNuevaTarea.addEventListener("click", () => {
  form.reset();
  idTareaEditar = null;
  modal.showModal();
});


btnCancelar.addEventListener("click", () => {
  form.reset();
  idTareaEditar = null;
  modal.close();
});


form.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(form);

  if (idTareaEditar !== null) {

    const editada = gestorTareas.updateTarea(
      idTareaEditar,
      datos.get("nombreTarea").trim(),
      datos.get("fechaVencimiento"),
      datos.get("prioridad")
    );

    if (editada) {
      form.reset();
      idTareaEditar = null;
      modal.close();
      pintarTareas();
    } else {
      alert("Error al editar la tarea o ya existe otra con ese nombre.");
    }
  } else {
    const creada = gestorTareas.addTareas(
      datos.get("nombreTarea").trim(),
      datos.get("fechaVencimiento"),
      datos.get("prioridad")
    );

    if (creada) {
      form.reset();
      modal.close();
      pintarTareas();
    } else {
      alert("Ya existe una tarea con ese nombre.");
    }
  }
});

const contenedorTareas = document.querySelector("#contenedorTareas");

contenedorTareas.addEventListener("click", (e) => {
  const elemento = e.target;

  const esEditar = elemento.classList.contains("btn-editar");
  const esEliminar = elemento.classList.contains("btn-eliminar");
  const esCompletar = elemento.classList.contains("btn-completar");

  if (esEditar) {
    const id = Number(elemento.name);
    const tarea = gestorTareas.buscarTarea(id);

    if (tarea) {
      idTareaEditar = tarea.idTarea;

      form.querySelector("#nombreTarea").value = tarea.nombre;

      if (tarea.fechaVencimiento) {
        form.fechaVencimiento.valueAsDate = new Date(tarea.fechaVencimiento);
      }

      for (const radio of form.prioridad) {
        if (radio.value.toLowerCase() === tarea.prioridad.toLowerCase()) {
          radio.checked = true;
        }
      }

      modal.showModal();
    }
  }

  if (esEliminar) {
    const id = elemento.name;
    gestorTareas.delTarea(id);
    pintarTareas();
  }

  if (esCompletar) {
    const id = elemento.name;
    gestorTareas.completarTarea(id);
    pintarTareas();
  }
});

const btnDelTareas = document.querySelector("#btnElTareas");
btnDelTareas.addEventListener("click", () => {
  gestorTareas.borrarTodasTareas();
  pintarTareas();
});


