import * as gestorLoginRegi from "./services/gestorLoginRegi";
import * as mostrarUI from "./ui/mostrarUI";
import * as gestorChat from "./services/gestorChat";
import Pusher from "pusher-js";

const REVERB_APP_KEY = "odb5xmwxbtaliqfz6szb";
const REVERB_HOST = "127.0.0.1";
const REVERB_PORT = 8080;

const btnChat = document.querySelector("#btn-chat");

window.Pusher = Pusher;

let pusher = null;
let canalActual = null;
let nombreUserActual = "";
let rolUser = "";

const crearPusher = () => {
  return new Pusher(REVERB_APP_KEY, {
    wsHost: REVERB_HOST,
    wsPort: REVERB_PORT,
    forceTLS: false,
    enabledTransports: ["ws"],
    cluster: "mt1",
    disableStats: true,
    enabled: true,
  });
};

const pintarEstado = (conectado) => {
  const estado = document.querySelector("#estado");
  if (!estado) {
    return;
  }

  if (conectado) {
    estado.textContent = "Conectado";
    estado.classList.add("conectado");
  } else {
    estado.textContent = "Desconectado";
    estado.classList.remove("conectado");
  }
};

const ocultarSalas = () => {
  const selectSala = document.querySelector("#salaChat");
  if (selectSala) {
    selectSala.style.display = "none";
  }

  const labelSala = document.querySelector('label[for="salaChat"]');
  if (labelSala) {
    labelSala.style.display = "none";
  }
};

const abrirSala = async () => {
  const chat = document.querySelector("#chat");
  if (chat) {
    chat.innerHTML = "";
  }

  if (canalActual) {
    canalActual.unsubscribe();
    canalActual = null;
  }

  canalActual = pusher.subscribe("chat");

  canalActual.bind("message.sent", (data) => {
    console.log("Mensaje recibido desde el servidor:", data.message);
    const autor = data.from;
    mostrarUI.pintarMensaje(autor, data.message);
  });

  const historial = await gestorChat.obtenerMensajes();

  if (historial) {
  for (let i = historial.data.length - 1; i >= 0; i--) {
    const mensaje = historial.data[i];
    mostrarUI.pintarMensaje(mensaje.from, mensaje.texto);
    }
  }
};

const enviarMensaje = async (event) => {
  event.preventDefault();

  const inputMensaje = document.querySelector("#mensaje");
  if (!inputMensaje) {
    return;
  }

  const mensaje = inputMensaje.value.trim();

  if (mensaje === "") {
    return;
  }

  const msg = {
    message: mensaje,
    from: `${nombreUserActual} (${rolUser})`,
  };

  const resp = await gestorChat.enviarMensaje(msg);

  if (resp) {
    console.log("Confirmación del servidor:", resp);
    inputMensaje.value = "";
  }
};

const abrirChat = async () => {
  const userToken = gestorLoginRegi.recuperarTokenYidDeStorage();

  if (!userToken) {
    return;
  }

  const datosUser = await gestorLoginRegi.obtenerDatosUserLogueado(userToken);

  if (!datosUser) {
    return;
  }

  nombreUserActual = datosUser.name;
  rolUser = datosUser.rol;

  mostrarUI.pintarChat(datosUser.name, datosUser.id);

  const spanUsuario = document.querySelector("#usuario");
  if (spanUsuario) {
    spanUsuario.textContent = datosUser.name;
  }

  ocultarSalas();

  if (!pusher) {
    pusher = crearPusher();

    pusher.connection.bind("connected", () => {
      console.log("Conectado a Reverb");
      pintarEstado(true);
    });

    pusher.connection.bind("disconnected", () => {
      console.log("Desconectado de Reverb");
      pintarEstado(false);
    });

    pusher.connection.bind("error", (err) => {
      console.log("Error WebSocket:", err);
      pintarEstado(false);
    });
  }

  await abrirSala();

  const formChat = document.querySelector("#formularioChat");
  if (formChat) {
    formChat.addEventListener("submit", enviarMensaje);
  }
};

if (btnChat) {
  btnChat.addEventListener("click", (event) => {
    event.preventDefault();
    abrirChat();
  });
}

