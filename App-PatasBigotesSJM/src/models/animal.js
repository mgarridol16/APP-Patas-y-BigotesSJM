export class Animal {
  #nombre = "";
  #especie = "";
  #raza = "";
  #fechaNacimiento = "";
  #sexo = "";
  #tamano = "";
  #peso = 0;
  #fechaEntrada = "";
  #motivoEntrada = "";
  #estadoActual = "disponible";
  #fotografia = "";

  constructor(datos) {
    this.nombre = datos.nombre;
    this.especie = datos.especie;
    this.raza = datos.raza;
    this.fechaNacimiento = datos.fechaNacimiento;
    this.sexo = datos.sexo;
    this.tamano = datos.tamano;
    this.peso = datos.peso;
    this.fechaEntrada = datos.fechaEntrada;
    this.motivoEntrada = datos.motivoEntrada;
    this.estadoActual = datos.estadoActual || "disponible";
    this.fotografia = datos.fotografia || "";
  }

  set nombre(valor) {
    this.#nombre = typeof valor === "string" ? valor.trim() : "";
  }
  get nombre() {
    return this.#nombre;
  }

  set especie(valor) {
    const especiesValidas = ["perro", "gato", "conejo", "ave", "otra"];
    this.#especie = especiesValidas.includes(valor) ? valor : "otra";
  }
  get especie() {
    return this.#especie;
  }

  set raza(valor) {
    this.#raza = valor ? valor.trim() : "Mestizo";
  }
  get raza() {
    return this.#raza;
  }

  set sexo(valor) {
    this.#sexo = valor;
  }
  get sexo() {
    return this.#sexo;
  }

  set tamano(valor) {
    this.#tamano = valor;
  }
  get tamano() {
    return this.#tamano;
  }

  set peso(valor) {
    this.#peso = Number(valor) || 0;
  }
  get peso() {
    return this.#peso;
  }

  set fechaEntrada(valor) {
    this.#fechaEntrada = valor;
  }
  get fechaEntrada() {
    return this.#fechaEntrada;
  }

  set motivoEntrada(valor) {
    this.#motivoEntrada = valor ? valor.trim() : "";
  }
  get motivoEntrada() {
    return this.#motivoEntrada;
  }

  set estadoActual(valor) {
    this.#estadoActual = valor;
  }
  get estadoActual() {
    return this.#estadoActual;
  }

  set fotografia(valor) {
    this.#fotografia = valor;
  }
  get fotografia() {
    return this.#fotografia;
  }
}
