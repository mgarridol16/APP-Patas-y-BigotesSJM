import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as gestorMatch from "./services/gestorMatch";
import * as mostrarUI from "./ui/mostrarUI";
import { abrirFichaAnimal } from "./mainAdoptar";

export const cargarVistaMatch = async () => {
  mostrarUI.pintarMatch();

  const rejillaMatch = document.getElementById("rejillaMatches");
  if (!rejillaMatch) return;

  const datosSesion = gestorLoginRegi.recuperarTokenYidDeStorage();

  if (!datosSesion || !datosSesion.token) {
    rejillaMatch.innerHTML =
      "<p>Necesitas iniciar sesión para ver tus matches.</p>";
    return;
  }

  const resultado = await gestorMatch.obtenerMatch(datosSesion);

  if (!resultado) {
    rejillaMatch.innerHTML =
      "<p>No se han podido cargar tus matches desde el servidor.</p>";
    return;
  }

  const animalesMatch = resultado.data || [];

  mostrarUI.pintarTarjetasMatch(animalesMatch);

  const botonesFicha = rejillaMatch.querySelectorAll(".botonFicha");

  botonesFicha.forEach((boton) => {
    boton.addEventListener("click", () => {
      const idAnimal = Number(boton.dataset.id);
      const animal = animalesMatch.find((item) => item.id === idAnimal);
      abrirFichaAnimal(animal);
    });
  });
};

document.addEventListener("click", (e) => {
  if (
    e.target &&
    (e.target.id === "btn-MisAnimales" || e.target.closest("#btn-MisAnimales"))
  ) {
    e.preventDefault();
    cargarVistaMatch();
  }
});
