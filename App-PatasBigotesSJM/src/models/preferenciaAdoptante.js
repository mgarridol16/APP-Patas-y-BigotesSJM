export class PreferenciaAdoptante {

    #especie = null;
    #tamano = null;
    #tipoVivienda = null;
    #tamanoVivienda = null;
    #jardin = false;
    #tiempoDisponible = null;
    #nivelActividad = null;
    #ninos = false;
    #otrosAnimales = false;
    #experiencia = null;
    #necesidadesEspeciales = false;
    #caracter = null;
    #restriccionesConvivencia = null;

    constructor(
        especie = null,
        tamano = null,
        tipoVivienda = null,
        tamanoVivienda = null,
        jardin = false,
        tiempoDisponible = null,
        nivelActividad = null,
        ninos = false,
        otrosAnimales = false,
        experiencia = null,
        necesidadesEspeciales = false,
        caracter = null,
        restriccionesConvivencia = null,
    ) {
        this.especie = especie;
        this.tamano = tamano;
        this.tipoVivienda = tipoVivienda;
        this.tamanoVivienda = tamanoVivienda;
        this.jardin = jardin;
        this.tiempoDisponible = tiempoDisponible;
        this.nivelActividad = nivelActividad;
        this.ninos = ninos;
        this.otrosAnimales = otrosAnimales;
        this.experiencia = experiencia;
        this.necesidadesEspeciales = necesidadesEspeciales;
        this.caracter = caracter;
        this.restriccionesConvivencia = restriccionesConvivencia;
    }

    set especie(valor) {
        const especiesValidas = ["perro", "gato", "conejo", "ave", "otro"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#especie = null;
        } else if (!especiesValidas.includes(valor.toLowerCase())) {
            console.error("Error: La especie solo puede ser perro, gato, conejo, ave u otro.");
            this.#especie = null;
        } else {
            this.#especie = valor.toLowerCase();
        }
    }

    get especie() {
        return this.#especie;
    }

    set tamano(valor) {
        const tamanosValidos = ["pequeno", "mediano", "grande"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#tamano = null;
        } else if (!tamanosValidos.includes(valor.toLowerCase())) {
            console.error("Error: El tamaño solo puede ser pequeno, mediano o grande.");
            this.#tamano = null;
        } else {
            this.#tamano = valor.toLowerCase();
        }
    }

    get tamano() {
        return this.#tamano;
    }

    set tipoVivienda(valor) {
        const tiposValidos = ["piso", "casa", "chalet"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#tipoVivienda = null;
        } else if (!tiposValidos.includes(valor.toLowerCase())) {
            console.error("Error: El tipo de vivienda solo puede ser piso, casa o chalet.");
            this.#tipoVivienda = null;
        } else {
            this.#tipoVivienda = valor.toLowerCase();
        }
    }

    get tipoVivienda() {
        return this.#tipoVivienda;
    }

    set tamanoVivienda(valor) {
        const tamanosValidos = ["pequena", "mediana", "grande"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#tamanoVivienda = null;
        } else if (!tamanosValidos.includes(valor.toLowerCase())) {
            console.error("Error: El tamaño de la vivienda solo puede ser pequena, mediana o grande.");
            this.#tamanoVivienda = null;
        } else {
            this.#tamanoVivienda = valor.toLowerCase();
        }
    }

    get tamanoVivienda() {
        return this.#tamanoVivienda;
    }

    set jardin(valor) {
        this.#jardin = Boolean(valor);
    }

    get jardin() {
        return this.#jardin;
    }

    set tiempoDisponible(valor) {
        const opcionesValidas = ["poco", "medio", "mucho"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#tiempoDisponible = null;
        } else if (!opcionesValidas.includes(valor.toLowerCase())) {
            console.error("Error: El tiempo disponible solo puede ser poco, medio o mucho.");
            this.#tiempoDisponible = null;
        } else {
            this.#tiempoDisponible = valor.toLowerCase();
        }
    }

    get tiempoDisponible() {
        return this.#tiempoDisponible;
    }

    set nivelActividad(valor) {
        const nivelesValidos = ["bajo", "medio", "alto"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#nivelActividad = null;
        } else if (!nivelesValidos.includes(valor.toLowerCase())) {
            console.error("Error: El nivel de actividad solo puede ser bajo, medio o alto.");
            this.#nivelActividad = null;
        } else {
            this.#nivelActividad = valor.toLowerCase();
        }
    }

    get nivelActividad() {
        return this.#nivelActividad;
    }

    set ninos(valor) {
        this.#ninos = Boolean(valor);
    }

    get ninos() {
        return this.#ninos;
    }

    set otrosAnimales(valor) {
        this.#otrosAnimales = Boolean(valor);
    }

    get otrosAnimales() {
        return this.#otrosAnimales;
    }

    set experiencia(valor) {
        const opcionesValidas = ["ninguna", "algo", "mucha"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#experiencia = null;
        } else if (!opcionesValidas.includes(valor.toLowerCase())) {
            console.error("Error: La experiencia solo puede ser ninguna, algo o mucha.");
            this.#experiencia = null;
        } else {
            this.#experiencia = valor.toLowerCase();
        }
    }

    get experiencia() {
        return this.#experiencia;
    }

    set necesidadesEspeciales(valor) {
        this.#necesidadesEspeciales = Boolean(valor);
    }

    get necesidadesEspeciales() {
        return this.#necesidadesEspeciales;
    }

    set caracter(valor) {
        const caracteresValidos = ["tranquilo", "jugueton", "activo"];

        if (valor === null || valor === undefined || valor.trim() === "") {
            this.#caracter = null;
        } else if (!caracteresValidos.includes(valor.toLowerCase())) {
            console.error("Error: El carácter solo puede ser tranquilo, jugueton o activo.");
            this.#caracter = null;
        } else {
            this.#caracter = valor.toLowerCase();
        }
    }

    get caracter() {
        return this.#caracter;
    }

    set restriccionesConvivencia(valor) {
        if (valor === null || valor === undefined) {
            this.#restriccionesConvivencia = null;
            return;
        }

        const texto = valor.trim();

        if (texto === "") {
            this.#restriccionesConvivencia = null;
        } else if (texto.length > 1000) {
            console.error("Error: Las restricciones de convivencia no pueden superar los 1000 caracteres.");
            this.#restriccionesConvivencia = null;
        } else {
            this.#restriccionesConvivencia = texto;
        }
    }

    get restriccionesConvivencia() {
        return this.#restriccionesConvivencia;
    }
}
