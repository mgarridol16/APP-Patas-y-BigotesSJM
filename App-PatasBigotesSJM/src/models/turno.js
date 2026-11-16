export class Turno {

    #id = null;
    #personalId = null;
    #diaSemana = "Lunes";
    #horarioInicio = "08:00";
    #horarioFin = "14:00";


    constructor(personalId = null, diaSemana = "Lunes", horarioInicio = "08:00", horarioFin = "14:00") {
        this.personalId = personalId;
        this.diaSemana = diaSemana;
        this.horarioInicio = horarioInicio;
        this.horarioFin = horarioFin;
    }


    set id(valor) {
        if (valor === null || valor === undefined) {
            this.#id = null;
        } else {
            this.#id = valor;
        }
    }

    get id() {
        return this.#id;
    }


    set personalId(valor) {
        if (valor === null || valor === undefined || valor < 1) {
            console.error("Error: El identificador del trabajador no es válido.");
            this.#personalId = null;
        } else {
            this.#personalId = valor;
        }
    }

    get personalId() {
        return this.#personalId;
    }


    set diaSemana(valor) {
        const diasValidos = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];

        if (!valor || !diasValidos.includes(valor)) {
            console.error("Error: El día solo puede ser un día de la semana.");
            this.#diaSemana = "Lunes";
        } else {
            this.#diaSemana = valor;
        }
    }

    get diaSemana() {
        return this.#diaSemana;
    }


    set horarioInicio(valor) {
        if (typeof valor !== "string" || !valor) {
            console.error("Error: La hora de inicio no es válida.");
            this.#horarioInicio = "08:00";
        } else {
            this.#horarioInicio = valor;
        }
    }

    get horarioInicio() {
        return this.#horarioInicio;
    }


    set horarioFin(valor) {
        if (typeof valor !== "string" || !valor) {
            console.error("Error: La hora de fin no es válida.");
            this.#horarioFin = "14:00";
        } else {
            this.#horarioFin = valor;
        }
    }

    get horarioFin() {
        return this.#horarioFin;
    }
}
