export class Example {
  static contadorGlobal = 0;

  id = 0;
  #nombre = "";
  #fechaExample = new Date();

  constructor(id = null, nombre, fechaExample = null) {
    this.id = id ?? ++Evento.contadorGlobal;
    Evento.contadorGlobal = Math.max(Evento.contadorGlobal, this.id);
    this.setNombre = nombre;
    this.setFechaExample = fechaExample ? new Date(fechaExample) : null;
    this.diasRestantesExamples = this.calcularDiasRestantes();


  }


 set setNombre(nombre) {
    this.#nombre = nombre ? nombre : "sin nombre";
}

  get getNombre() {
    return this.#nombre;
  }

set setFechaExample(fecha) {
  this.#fechaExample = fecha ? new Date(fecha) : null;
}

  get getFechaExample(){
    return this.#fechaExample;
  }

  calcularDiasRestantes() {
    if (this.fechaExample === null || isNaN(this.fechaExample)){
        return 0;
    }
    return Math.floor((this.fechaExample - new Date()) / 86400000);
  }
}
