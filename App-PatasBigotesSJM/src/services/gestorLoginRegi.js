import { User } from "../models/user";

export const registrarUser = async (datos, urlFoto = null) => {
  try {
    const name = datos.get("name").trim();
    const email = datos.get("email").trim();
    const password = datos.get("password").trim();

    if (!name || typeof name !== "string") {
      throw new Error("El nombre es obligatorio y debe ser string.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new Error("El email introducido no tiene un formato válido.");
    }

    if (!password || password.length < 6) {
      throw new Error(
        "La contraseña debe ser un texto de al menos 6 caracteres.",
      );
    }

    const nuevoUser = new User(name, email, "adoptante", password);

    const objetoParaEnviar = {
      name: nuevoUser.name,
      email: nuevoUser.email,
      rol: nuevoUser.rol,
      password: nuevoUser.password,
    };

    if (urlFoto) {
      objetoParaEnviar.foto_perfil = urlFoto;
    }

    const respuesta = await fetch("http://127.0.0.1:8001/api/registerUser/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(objetoParaEnviar),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const creado = await respuesta.json();
    console.log("Respuesta servidor:", creado);

    const userRecibido = {
      idUser: creado.data.id,
      token: creado.data.token,
    };

    subirUserLocalStorage(userRecibido);

    return userRecibido;
  } catch (error) {
    console.error("No se pudo registrar el usuario:", error.message);
    return null;
  }
};

export const subirUserLocalStorage = (userRecibido) => {
  try {
    console.log(userRecibido);
    localStorage.setItem("token", JSON.stringify(userRecibido));
  } catch (error) {
    console.error("No se pudo guardar el usuario en localStorage:", error);
  }
};

export const loguinUser = async (datos) => {
  try {
    const email = datos.get("email")?.trim();
    const password = datos.get("password")?.trim();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new Error("El email introducido no tiene un formato válido.");
    }

    if (!password || password.length < 6) {
      throw new Error(
        "La contraseña debe ser un texto de al menos 6 caracteres.",
      );
    }

    const objetoParaEnviar = {
      email: datos.get("email").trim(),
      password: datos.get("password").trim(),
    };

    console.log(JSON.stringify(objetoParaEnviar));

    const respuesta = await fetch("http://127.0.0.1:8001/api/loginUser/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(objetoParaEnviar),
    });

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    // console.log(respuesta);
    const creado = await respuesta.json();
    // console.log("Respuesta servidor:", creado);

    const userRecibido = {
      idUser: creado.data.id,
      token: creado.data.token,
    };

    subirUserLocalStorage(userRecibido);

    return userRecibido;
  } catch (error) {
    console.error("No se pudo loguear el usuario:", error.message);
    return null;
  }
};

export const logout = async (datosGuardados) => {
  const tokenString = datosGuardados.token;
  const idUser = datosGuardados.idUser;

  const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
  if (!tokenRegex.test(tokenString)) {
    return false;
  }

  try {
    const respuesta = await fetch("http://127.0.0.1:8001/api/logout/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenString}`,
      },
      body: JSON.stringify({ idUser: idUser }),
    });

    if (respuesta.ok) {
      localStorage.removeItem("token");
      return true;
    }

    return false;
  } catch (error) {
    console.error("Error de red en logout:", error);
    return false;
  }
};

export const recuperarTokenYidDeStorage = () => {
  const texto = localStorage.getItem("token");
  if (!texto) return null;

  try {
    const datos = JSON.parse(texto);
    return datos;
  } catch (error) {
    console.error("Error al parsear el localStorage:", error);
    return null;
  }
};

export const obtenerDatosUserLogueado = async (userToken) => {
    const userID = userToken.idUser;
    const tokenString = userToken.token;

    const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
    if (!tokenRegex.test(tokenString)) {
    return false;
    }

    try {
    const url = `http://127.0.0.1:8001/api/obtenerUser/${userID}`;
    const respuesta = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${tokenString}`,
      },
    });

    if (!respuesta.ok) {
        throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const userObtenido = await respuesta.json();
    // console.log("Respuesta servidor:", userObtenido);

    const userRecibido = {
      idUser: userObtenido.id,
      fotoPerfil: userObtenido.fotoPerfil,
      name: userObtenido.name,
      email: userObtenido.email,
      rol: userObtenido.rol
    };

    if(userRecibido){
      return userRecibido;
    }


  } catch (error) {
    console.error("Error de red en logout:", error);
    return null;
  }

};

export const editUser = async (datos, userToken) => {

  try{
        const tokenString = userToken.token;
        const idUser = userToken.idUser;

        const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
        if (!tokenRegex.test(tokenString)) {
          return false;
        }


        const nameUser = datos.get("nameEdit").trim();
        const email = datos.get("emailEdit").trim();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;


        if (!nameUser && !email) {
          throw new Error("No has cambiado ningún dato.");
        }

        if (nameUser && nameUser.length < 3) throw new Error("El nombre debe tener al menos 3 letras.");
        if (nameUser && !nameRegex.test(nameUser)) throw new Error("El nombre solo puede contener letras y espacios.");
        if (email && !emailRegex.test(email)) throw new Error("Introduce un email válido.");


        const objetoParaEnviar = {
          nameUser: nameUser || null,
          email: email || null
        };

        // console.log(JSON.stringify(objetoParaEnviar));

        const url = `http://127.0.0.1:8001/api/editUser/${idUser}`;
        const respuesta = await fetch(url, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenString}`,
          },
          body: JSON.stringify(objetoParaEnviar),
        });

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const editado = await respuesta.json();
        console.log("Respuesta servidor:", editado);

        subirUserLocalStorage({ idUser, token: tokenString });

        return true;

  }catch(error){
    console.error("Error en editar user:", error);
    return false;
  }

}

export const cambiarFotoPerfil = async (urlFoto, userToken) => {

  try {
        const tokenString = userToken.token;
        const idUser = userToken.idUser;

        const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
        if (!tokenRegex.test(tokenString)) {
          return false;
        }

        const url = `http://127.0.0.1:8001/api/editUser/${idUser}`;
        const respuesta = await fetch(url, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${tokenString}`,
          },
          body: JSON.stringify({ fotoPerfil: urlFoto }),
        });

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        subirUserLocalStorage({ idUser, token: tokenString });

        return true;

  } catch (error) {
    console.error("Error al guardar la foto de perfil:", error);
    return false;
  }

}

export const cambiarContraseña = async (userToken, datosUser) => {
  try{
      const token = userToken.token;
      const idUser = datosUser.idUser;

      const tokenRegex = /^\d+\|[A-Za-z0-9]{40,}$/;
          if (!tokenRegex.test(token)) {
            return false;
          }

          if(idUser < 0){
            return false;
          }


          const url = `http://127.0.0.1:8001/api/resetPassword/${idUser}`;
          const respuesta = await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          });

          if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
          }

          const data = await respuesta.json();

          return data.mensaje || true;
  }catch(error){
    console.error("Error al cambiar contraseña:", error);
    return false;
  }


}
