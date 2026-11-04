export class User {

    #name = "";
    #email = "";
    #rol = "";
    #password = "";
    #token = null;


    constructor(name = "", email = "", rol = "adoptante", password = "") {
        this.name = name;
        this.email = email;
        this.rol = rol;
        this.password = password;
    }


    set name(nombre) {
        if (typeof nombre !== "string" || nombre.trim() === "") {
            console.error("Error: El nombre no puede estar vacío.");
            this.#name = "sin nombre";
        } else {
            this.#name = nombre.trim();
        }
    }

    get name() {
        return this.#name;
    }


    set email(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (typeof email !== "string" || !emailRegex.test(email.trim())) {
            console.error("Error: El email introducido no tiene un formato válido.");
            this.#email = "sin email";
        } else {
            this.#email = email.trim();
        }
    }

    get email() {
        return this.#email;
    }


    set rol(rol) {
        const rolesValidos = ["admin", "user", "adoptante"];

        if (!rol || !rolesValidos.includes(rol.toLowerCase())) {
            console.error(`Error: Rol no válido.`);
            this.#rol = "user";
        } else {
            this.#rol = rol.toLowerCase();
        }
    }

    get rol() {
        return this.#rol;
    }


    set password(password) {
        if (typeof password !== "string" || password.length < 6) {
            console.error("Error: La contraseña debe ser un texto de al menos 6 caracteres.");
            this.#password = "sin password";
        } else {
            this.#password = password;
        }
    }

    get password() {
        return this.#password;
    }


    set token(token) {
        this.#token = token;
    }

    get token() {
        return this.#token;
    }
}
