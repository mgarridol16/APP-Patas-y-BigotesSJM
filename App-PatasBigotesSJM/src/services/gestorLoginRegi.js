import { User } from "../models/user";

export const registrarUser = async (datos) => {
    try {
        const name = datos.get("name")?.trim();
        const email = datos.get("email")?.trim();
        const password = datos.get("password")?.trim();

        if (!name || typeof name !== "string") {
            throw new Error("El nombre es obligatorio y debe ser string.");
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            throw new Error("El email introducido no tiene un formato válido.");
        }

        if (!password || password.length < 6) {
            throw new Error("La contraseña debe ser un texto de al menos 6 caracteres.");
        }


        const nuevoUser = new User(name, email, "adoptante", password);

        const objetoParaEnviar = {
            name: nuevoUser.name,
            email: nuevoUser.email,
            rol: nuevoUser.rol,
            password: nuevoUser.password,
        };

        const respuesta = await fetch(
            "http://127.0.0.1:8000/api/registerUser/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(objetoParaEnviar)
            }
        );

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const creado = await respuesta.json();
        console.log("Respuesta servidor:", creado);


        const userRecibido = {
            "name" : creado.data.name,
            "token" : creado.data.token
        }

        subirUserLocalStorage(userRecibido);

        return userRecibido.name;

    } catch (error) {
        console.error("No se pudo registrar el usuario:", error.message);
        return null;
    }
};

const mapearUser = (item) => {
    return new User(
        item.name,
        item.email,
        item.rol,
        item.password
    );
};

export const subirUserLocalStorage = (userRecibido) => {
    try {
        console.log(userRecibido);
        localStorage.setItem("adoptante", JSON.stringify(userRecibido));
    } catch (error) {
        console.error("No se pudo guardar el usuario en localStorage:", error);
    }
};


export const loguinUser =  async (datos) => {
      try {
        const email = datos.get("email")?.trim();
        const password = datos.get("password")?.trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            throw new Error("El email introducido no tiene un formato válido.");
        }

        if (!password || password.length < 6) {
            throw new Error("La contraseña debe ser un texto de al menos 6 caracteres.");
        }



        const objetoParaEnviar = {
            email: datos.get("email").trim(),
            password: datos.get("password").trim(),
        };

        console.log(JSON.stringify(objetoParaEnviar))

        const respuesta = await fetch(
            "http://127.0.0.1:8000/api/loginUser/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(objetoParaEnviar)
            }
        );

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        console.log(respuesta);
        const creado = await respuesta.json();
        console.log("Respuesta servidor:", creado);


        const userRecibido = {
            "idUser" : creado.data.id,
            "token" : creado.data.token
        }

        subirUserLocalStorage(userRecibido);

        return userRecibido;

    } catch (error) {
        console.error("No se pudo loguear el usuario:", error.message);
        return null;
    }
}
