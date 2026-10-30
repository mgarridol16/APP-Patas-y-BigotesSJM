const contenedorTareas = document.querySelector("#contenedorTareas");

export const pintarTodasTareas = (tareas) => {
  if (!contenedorTareas) return;
  contenedorTareas.innerHTML = "";

  for (const t of tareas) {
    const car = document.createElement("div");
    car.classList.add("card");

    const card_wrapper = document.createElement("div");
    card_wrapper.classList.add("card-wrapper");

    const title_wrapper = document.createElement("div");
    title_wrapper.classList.add("title-wrapper");

    const h4 = document.createElement("h4");
    h4.innerText = t.nombre;

    const span = document.createElement("span");
    span.innerText = t.prioridad.toUpperCase();

    const spanHecha = document.createElement("span");
    if (t.hecha) {
      spanHecha.innerText = "Hecha";
      spanHecha.classList.add("alert-pill", "alert-l");
    } else {
      spanHecha.innerText = "Pendiente";
      spanHecha.classList.add("alert-pill", "alert-h");
    }

    if (t.prioridad.toLowerCase() === "baja") {
      span.classList.add("alert-pill", "alert-l");
    } else if (t.prioridad.toLowerCase() === "media") {
      span.classList.add("alert-pill", "alert-m");
    } else if (t.prioridad.toLowerCase() === "alta") {
      span.classList.add("alert-pill", "alert-h");
    }

    title_wrapper.appendChild(h4);
    title_wrapper.append(spanHecha, span);
    card_wrapper.appendChild(title_wrapper);

    const idTarea = document.createElement("p");
    idTarea.innerText = "ID tarea: " + t.idTarea;

    const nombre = document.createElement("p");
    nombre.innerText = "Nombre: " + t.nombre;

    const prioridad = document.createElement("p");
    prioridad.innerText = "Prioridad: " + t.prioridad;

    const fechaVencimiento = document.createElement("p");
    let fechaObj = t.fechaVencimiento ? new Date(t.fechaVencimiento) : null;
    let fechaParseada = fechaObj ? fechaObj.toLocaleDateString("es-ES") : "Sin fecha";
    fechaVencimiento.innerText = "Fecha vencimiento : " + fechaParseada;

    const diasRes = document.createElement("p");
    diasRes.innerText = "Dias restantes: " + t.diasRestantes;

    card_wrapper.append(idTarea, nombre, prioridad, fechaVencimiento, diasRes);

    const btnsTarjetas = document.createElement("div");
    btnsTarjetas.classList.add("btnsTarjetas");

    const buttonEditar = document.createElement("button");
    buttonEditar.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Editar`;
    buttonEditar.classList.add("btn-editar");
    buttonEditar.name = t.idTarea;

    const buttonEliminar = document.createElement("button");
    buttonEliminar.innerHTML = `<i class="fa-solid fa-trash"></i> Eliminar`;
    buttonEliminar.classList.add("btn-eliminar");
    buttonEliminar.name = t.idTarea;

    const buttonCompletar = document.createElement("button");
    buttonCompletar.innerText = "Completar";
    buttonCompletar.classList.add("btn-completar");
    buttonCompletar.name = t.idTarea;

    btnsTarjetas.append(buttonEditar, buttonEliminar, buttonCompletar);
    card_wrapper.appendChild(btnsTarjetas);

    car.appendChild(card_wrapper);
    contenedorTareas.appendChild(car);
  }
};
