export class Trabajador {

    #id = null;
    #nombre = "";
    #tlf = "";
    #puesto = "personal";
    #especialidad = "";
    #disponibilidad = "disponible";
    #estado = "activo";


    constructor(nombre = "", tlf = "", puesto = "personal", especialidad = "", disponibilidad = "disponible", estado = "activo") {
        this.nombre = nombre;
        this.tlf = tlf;
        this.puesto = puesto;
        this.especialidad = especialidad;
        this.disponibilidad = disponibilidad;
        this.estado = estado;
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


    set nombre(valor) {
        if (typeof valor !== "string" || valor.trim() === "") {
            console.error("Error: El nombre no puede estar vacío.");
            this.#nombre = "sin nombre";
        } else {
            this.#nombre = valor.trim();
        }
    }

    get nombre() {
        return this.#nombre;
    }


    set tlf(valor) {
        const tlfRegex = /^\d{9,15}$/;

        if (typeof valor !== "string" || !tlfRegex.test(valor.trim())) {
            console.error("Error: El teléfono debe tener entre 9 y 15 dígitos.");
            this.#tlf = "sin telefono";
        } else {
            this.#tlf = valor.trim();
        }
    }

    get tlf() {
        return this.#tlf;
    }


    set puesto(valor) {
        const puestosValidos = ["personal", "veterinario"];

        if (!valor || !puestosValidos.includes(valor.toLowerCase())) {
            console.error("Error: El puesto solo puede ser personal o veterinario.");
            this.#puesto = "personal";
        } else {
            this.#puesto = valor.toLowerCase();
        }
    }

    get puesto() {
        return this.#puesto;
    }


    set especialidad(valor) {
        if (this.#puesto !== "veterinario") {
            this.#especialidad = "";
            return;
        }

        if (typeof valor === "string") {
            this.#especialidad = valor.trim();
        } else {
            this.#especialidad = "";
        }
    }

    get especialidad() {
        return this.#especialidad;
    }


    set disponibilidad(valor) {
        const disponibilidadesValidas = ["disponible", "noDisponible", "vacaciones", "baja"];

        if (!valor || !disponibilidadesValidas.includes(valor)) {
            console.error("Error: La disponibilidad solo puede ser disponible, noDisponible, vacaciones o baja.");
            this.#disponibilidad = "disponible";
        } else {
            this.#disponibilidad = valor;
        }
    }

    get disponibilidad() {
        return this.#disponibilidad;
    }


    set estado(valor) {
        const estadosValidos = ["activo", "inactivo"];

        if (!valor || !estadosValidos.includes(valor)) {
            console.error("Error: El estado solo puede ser activo o inactivo.");
            this.#estado = "activo";
        } else {
            this.#estado = valor;
        }
    }

    get estado() {
        return this.#estado;
    }
}
