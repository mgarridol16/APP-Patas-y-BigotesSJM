import { recuperarTokenYidDeStorage, obtenerDatosUserLogueado } from "./services/gestorLoginRegi";
import * as gestorTareas from "./services/gestorTareas";
import { pintarTablaTareas } from "./ui/mostrarUI";

const botonTareas = document.querySelector("#btn-tareas");
const contenedor = document.querySelector("#contenedorPrincipal");
let rol = "";

const categorias = {
  veterinario: [
    ["urgencias_criticos", "Urgencias y cuidados críticos"],
    ["diagnostico_tratamiento", "Diagnóstico y tratamiento"],
    ["preventiva_salud_publica", "Medicina preventiva"],
    ["asesoramiento_seguimiento_gestion", "Asesoramiento y seguimiento"],
  ],
};

const puedeCrear = () => rol === "admin" || rol === "administrador";
const puedeCambiarEstado = () => puedeCrear() || rol === "veterinario";
const mostrarError = (error) => {
  console.error("Error en tareas:", error);
  const mensaje = document.querySelector("#mensajeTareas");
  if (mensaje) {
    mensaje.textContent = error.message;
    mensaje.style.color = "red";
  }
};

const recargar = async () => {
  const tareas = await gestorTareas.obtenerTareas(recuperarTokenYidDeStorage());
  pintarTablaTareas(tareas, puedeCrear(), puedeCambiarEstado());
};

botonTareas?.addEventListener("click", async (evento) => {
  evento.preventDefault();
  pintarTablaTareas([], false, false);
  try {
    const token = recuperarTokenYidDeStorage();
    if (!token) throw new Error("Debes iniciar sesión.");
    const usuario = await obtenerDatosUserLogueado(token);
    if (!usuario) throw new Error("No se han podido comprobar tus permisos.");
    rol = usuario.rol;
    await recargar();
  } catch (error) {
    mostrarError(error);
  }
});

contenedor?.addEventListener("click", async (evento) => {
  if (evento.target.id !== "btnCrearTarea") return;
  try {
    const token = recuperarTokenYidDeStorage();
    const [opciones, instalaciones] = await Promise.all([
      gestorTareas.obtenerOpciones(token),
      gestorTareas.obtenerInstalaciones(token),
    ]);
    const dialogo = document.createElement("dialog");
    dialogo.className = "modalTarea";
    dialogo.innerHTML = `
      <form id="formTarea">
        <h2>Crear tarea</h2>
        <label for="tipoTarea">Tipo</label>
        <select id="tipoTarea" required><option value="veterinario">Veterinario</option><option value="limpieza">Limpieza</option></select>
        <label for="categoriaTarea" id="etiquetaCategoriaTarea">Categoría</label>
        <select id="categoriaTarea" required></select>
        <label for="destinoTarea" id="etiquetaDestinoTarea">Animal</label>
        <select id="destinoTarea" required></select>
        <label for="enfermeriaTarea" id="etiquetaEnfermeria">Enfermería</label>
        <select id="enfermeriaTarea" required></select>
        <label for="trabajadorTarea">Trabajador/a</label>
        <select id="trabajadorTarea" required></select>
        <label for="segundoTrabajadorTarea" id="etiquetaSegundoTrabajador">Segundo trabajador/a</label>
        <select id="segundoTrabajadorTarea"></select>
        <label for="fechaTarea">Fecha programada</label>
        <input id="fechaTarea" type="date">
        <label for="observacionesTarea">Observaciones</label>
        <textarea id="observacionesTarea" rows="3"></textarea>
        <p id="errorTarea" role="alert"></p>
        <div><button class="btnCrearTarea" type="submit">Crear tarea</button>
        <button type="button" id="cancelarTarea">Cancelar</button></div>
      </form>`;
    document.body.append(dialogo);
    const tipo = dialogo.querySelector("#tipoTarea");
    const categoria = dialogo.querySelector("#categoriaTarea");
    const destino = dialogo.querySelector("#destinoTarea");
    const enfermeria = dialogo.querySelector("#enfermeriaTarea");
    const trabajador = dialogo.querySelector("#trabajadorTarea");
    const segundoTrabajador = dialogo.querySelector("#segundoTrabajadorTarea");
    const actualizarEnfermerias = () => {
      const elegida = enfermeria.value;
      const animal = opciones.animales.find((elemento) => String(elemento.id) === destino.value);
      enfermeria.replaceChildren(new Option("Selecciona una enfermería", ""));
      instalaciones.filter((instalacion) => {
        const mantenimiento = (instalacion.estadoManteniemiento || "").trim().toLowerCase();
        return instalacion.tipo === "enfermeria" && instalacion.activa &&
          (instalacion.animalesAlojados === 0 || (animal && animal.instalacion_id === instalacion.id)) &&
          mantenimiento !== "revision" && mantenimiento !== "revisión";
      })
        .forEach((instalacion) => enfermeria.add(new Option(instalacion.zona, instalacion.id)));
      enfermeria.value = elegida;
      if (enfermeria.selectedIndex < 0) enfermeria.value = "";
    };
    const actualizarTrabajadores = () => {
      const requiereDos = tipo.value === "veterinario" && categoria.value === "urgencias_criticos";
      segundoTrabajador.hidden = !requiereDos;
      segundoTrabajador.required = requiereDos;
      dialogo.querySelector("#etiquetaSegundoTrabajador").hidden = !requiereDos;
      const disponibles = opciones.trabajadores.filter((persona) =>
        persona.puesto === (tipo.value === "veterinario" ? "veterinario" : "personal"));
      for (const selector of [trabajador, segundoTrabajador]) {
        const seleccionado = selector.value;
        selector.replaceChildren(new Option("Selecciona un trabajador/a", ""));
        disponibles.forEach((persona) => selector.add(new Option(persona.nombre, persona.id)));
        selector.value = seleccionado;
        if (selector.selectedIndex < 0) selector.value = "";
      }
      for (const opcion of segundoTrabajador.options) {
        opcion.disabled = opcion.value !== "" && opcion.value === trabajador.value;
      }
      if (segundoTrabajador.value === trabajador.value) segundoTrabajador.value = "";
    };
    const actualizarOpciones = () => {
      const esVeterinaria = tipo.value === "veterinario";
      categoria.replaceChildren();
      if (esVeterinaria) {
        categorias.veterinario.forEach(([valor, texto]) => categoria.add(new Option(texto, valor)));
      }
      categoria.hidden = !esVeterinaria;
      categoria.required = esVeterinaria;
      dialogo.querySelector("#etiquetaCategoriaTarea").hidden = !esVeterinaria;
      const lista = esVeterinaria ? opciones.animales : opciones.instalaciones_limpieza;
      const mensaje = !esVeterinaria && lista.length === 0
        ? "No hay instalaciones disponibles para limpieza"
        : "Selecciona una opción";
      destino.replaceChildren(new Option(mensaje, ""));
      lista.forEach((elemento) => destino.add(new Option(elemento.nombre || elemento.zona, elemento.id)));
      dialogo.querySelector("#etiquetaDestinoTarea").textContent = tipo.value === "veterinario" ? "Animal" : "Instalación";
      enfermeria.hidden = !esVeterinaria;
      enfermeria.required = esVeterinaria;
      dialogo.querySelector("#etiquetaEnfermeria").hidden = !esVeterinaria;
      actualizarEnfermerias();
      trabajador.value = "";
      segundoTrabajador.value = "";
      actualizarTrabajadores();
    };
    actualizarOpciones();
    tipo.addEventListener("change", actualizarOpciones);
    destino.addEventListener("change", actualizarEnfermerias);
    categoria.addEventListener("change", actualizarTrabajadores);
    trabajador.addEventListener("change", actualizarTrabajadores);
    dialogo.addEventListener("close", () => dialogo.remove());
    dialogo.querySelector("#cancelarTarea").addEventListener("click", () => dialogo.close());
    dialogo.querySelector("#formTarea").addEventListener("submit", async (event) => {
      event.preventDefault();
      const datos = {
        tipo_tarea: tipo.value,
        fecha_programada: dialogo.querySelector("#fechaTarea").value || null,
        observaciones: dialogo.querySelector("#observacionesTarea").value || null,
      };
      if (tipo.value === "veterinario") datos.categoria = categoria.value;
      datos[tipo.value === "veterinario" ? "animal_id" : "instalacion_id"] = Number(destino.value);
      if (tipo.value === "veterinario") datos.instalacion_id = Number(enfermeria.value);
      datos.trabajador_asignado_id = Number(trabajador.value);
      if (segundoTrabajador.required) datos.trabajador_secundario_id = Number(segundoTrabajador.value);
      const boton = event.submitter;
      boton.disabled = true;
      try {
        await gestorTareas.crearTarea(datos, recuperarTokenYidDeStorage());
      } catch (error) {
        console.error("Error al crear tarea:", error);
        dialogo.querySelector("#errorTarea").textContent = error.message;
        boton.disabled = false;
        return;
      }
      dialogo.close();
      try {
        await recargar();
      } catch (error) {
        mostrarError(error);
      }
    });
    dialogo.showModal();
  } catch (error) {
    mostrarError(error);
  }
});

contenedor?.addEventListener("change", async (evento) => {
  const selector = evento.target;
  if (!selector.classList.contains("estadoTarea")) return;
  selector.disabled = true;
  try {
    await gestorTareas.cambiarEstado(selector.dataset.id, selector.value, recuperarTokenYidDeStorage());
    await recargar();
  } catch (error) {
    selector.value = selector.dataset.estadoAnterior;
    selector.disabled = false;
    mostrarError(error);
  }
});
