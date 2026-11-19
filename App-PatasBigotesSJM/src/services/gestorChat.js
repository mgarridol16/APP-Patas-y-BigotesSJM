import * as gestorLoginRegi from "./gestorLoginRegi";


export const enviarMensaje = async (msg) => {
  const datosUser = gestorLoginRegi.recuperarTokenYidDeStorage();

  if (!datosUser) {
    return false;
  }

  const tokenString = datosUser.token;

  try {
    const response = await fetch(`http://127.0.0.1:8000/api/chat/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${tokenString}`,
      },
      body: JSON.stringify(msg),
    });

    const data = await response.json();

    if (!response.ok || data.status !== "ok") {
      return false;
    }

    return data;
  } catch (error) {
    return false;
  }
};

export const obtenerMensajes = async () => {
  const datosUser = gestorLoginRegi.recuperarTokenYidDeStorage();

  if (!datosUser) {
    return false;
  }

  const tokenString = datosUser.token;

  try {
    const response = await fetch(`http://127.0.0.1:8000/api/chat/obtenerMensajes`, {
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${tokenString}`,
      },
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      return false;
    }

    return data;
  } catch (error) {
    return false;
  }
};
