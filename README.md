```markdown
# 🐾 App Patas y Bigotes SJM — Guía Fullstack (Vite + Laravel)

Proyecto **Fullstack** dividido en dos módulos principales: el frontend con **JS Vanilla + Vite** y el backend con **Laravel REST API**[cite: 1, 2].

---

## 📁 Estructura del Monorepo / Proyecto

```text
App-PatasBigotesSJM/
├── backend/               # Proyecto Laravel (API REST)
│   ├── app/
│   │   ├── Http/Controllers/
│   │   └── Models/
│   ├── routes/
│   │   └── api.php        # Rutas de la API (/api/...)
│   └── .env               # Configuración de BD local
│
└── frontend/              # Proyecto JS Vanilla con Vite[cite: 1, 2]
    ├── src/
    │   ├── assets/        # Recursos estáticos (imágenes, iconos, etc.)[cite: 1]
    │   ├── data/          # Estado local o arrays globales (publisExamples.js)[cite: 1, 6]
    │   ├── models/        # Clases de JS (Publicacion.js)[cite: 1, 3]
    │   ├── services/      # Peticiones fetch / API (gestorExample.js)[cite: 1, 4]
    │   ├── ui/            # Renderizado del DOM (mostrarUI.js)[cite: 1, 5]
    │   └── mainExample.js # Coordinador de eventos[cite: 1, 2]
    ├── index.html[cite: 1]
    └── .gitignore[cite: 1]

```

---

## 🛠️ Levantamiento del Entorno Local

Para trabajar en local necesitas abrir **dos terminales distintas**:

### Terminal 1: Backend (Laravel)

```bash
cd backend
composer install
php artisan migrate --seed (TODAVIA NO)
php artisan serve

```

*El servidor backend arrancará normalmente en `http://127.0.0.1:8000`.*

### Terminal 2: Frontend (Vite)

```bash
cd frontend
npm install
npm run dev

```

*El servidor frontend arrancará en `http://localhost:5173`.*

---

## 🔄 Flujo de Trabajo Diario con Git (PULL ANTES DE TRABAJAR)

Al trabajar con dos carpetas en el mismo repositorio, la regla de Git sigue siendo la misma: **traer cambios antes de tocar código**.

### 1. Al conectar / Empezar la sesión

```bash
git status
git pull origin main

```

### 2. Durante el desarrollo

```bash
git add .
git commit -m "feat: conecta gestorTareas con endpoint de Laravel"

```

### 3. Al terminar la sesión

```bash
git pull origin main
git push origin main

```

---

## 🧠 Flujo de Datos Fullstack y Análisis de Peticiones `fetch`

Aquí desgranamos cómo viaja la información desde la base de datos hasta el navegador, utilizando la arquitectura por capas y la lógica asíncrona.

```text
[ Base de Datos MySQL ]
          ▲
          │ (Eloquent ORM)
[ Backend Laravel API ]
          ▲
          │ (Petición HTTP / JSON)
[ Services / Gestor (fetch) ][cite: 4]
          │ (Transformación / Mapeo)
          ▼
[ Instancias de Clase (Model) ][cite: 3]
          │ (Guarda en la colección)
          ▼
[ Data / Estado Local (publisExamples.js) ][cite: 6]
          │ (Consulta estado)
          ▼
[ Capa UI (DOM) ][cite: 5]

```

---

### 1. La Data (`data/publisExamples.js`)

Es la capa encargada de **almacenar el estado local** de la aplicación en memoria.

* Exporta una colección vacía (o con datos iniciales) para ser usada como fuente central en el cliente.


* Evita dispersar variables globales por distintos archivos.

```javascript
// Contenedor centralizado para las instancias de publicaciones
export const publicaciones = [];

```

---

### 2. El Módulo de Peticiones y Gestor (`services/gestorExample.js`)

Este módulo se encarga de la **comunicación remota con la API**, la **transformación de datos** y la **modificación del estado local en `data**`.

* **Petición HTTP con `fetch`:** Realiza la consulta asíncrona a la API externa o backend.
* **Validación de Respuesta (`respuesta.ok`):** Comprueba que el código de estado HTTP esté en el rango 200-299. Si falla (404, 500, etc.), lanza un error controlado.
* **Conversión a JSON:** Transforma el cuerpo de la respuesta HTTP en objetos literales de JS (`await respuesta.json()`).
* **Mapeo a Instancias de Clase (`map(mapearPublicaciones)`):** Transforma el JSON plano en objetos reales utilizando la plantilla de la clase (`new Publicacion(...)`).


* **Carga en la Data (`cargarPublicaciones`):** Mutación directa del array importado desde `data/publisExamples.js`.



```javascript
import { publicaciones } from "../data/publisExamples.js";
import { Publicacion } from "../models/Publicacion.js";

const mapearPublicaciones = (item) => {
    return new Publicacion(
        item.userId,
        item.id,
        item.title,
        item.body
    );
};

const cargarPublicaciones = (publis) => {
    for (let p of publis) {
        publicaciones.push(p);
    }
    console.log("Publicaciones cargadas correctamente en Data:", publicaciones);
};

export async function obtenerPublicaciones() {
    try {
        const respuesta = await fetch("[https://jsonplaceholder.typicode.com/posts](https://jsonplaceholder.typicode.com/posts)");

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos)) {
            throw new Error("La respuesta no tiene el formato esperado");
        }

        const publicacionesListas = datos.map(mapearPublicaciones);
        cargarPublicaciones(publicacionesListas);

        return publicacionesListas;
    } catch (error) {
        console.error("No se pudieron cargar las publicaciones:", error.message);
    }
}

export const obtenerPublisMias = () => {
    return publicaciones;
};

```

---

### 3. El Objeto / Modelo (`models/Publicacion.js`)

Define la estructura individual de la entidad, garantizando que el contrato de datos se respete en el frontend.

```javascript
export class Publicacion {
    #userId;
    #id;
    #title;
    #body;

    constructor(userId, id, title, body) {
        this.#userId = userId;
        this.#id = id;
        this.#title = title;
        this.#body = body;
    }

    get id() {
        return this.#id;
    }

    get title() {
        return this.#title;
    }

    get body() {
        return this.#body;
    }
}

```

---

### 4. La Capa UI (`ui/mostrarUI.js`)

Se encarga **exclusivamente del renderizado del DOM**. No sabe si los datos proceden de un `fetch`, de la `data` local o de un mock estático.

```javascript
const contenedor = document.querySelector("#contenedorPublicaciones");

export const pintarPublicaciones = (listaPublicaciones) => {
    if (!contenedor) return;
    contenedor.innerHTML = "";

    for (const pub of listaPublicaciones) {
        const article = document.createElement("article");
        article.classList.add("post-card");

        const titulo = document.createElement("h3");
        titulo.innerText = pub.title;

        const cuerpo = document.createElement("p");
        cuerpo.innerText = pub.body;

        article.append(titulo, cuerpo);
        contenedor.appendChild(article);
    }
};

```

---

### 5. El Controlador Principal (`mainExample.js`)

Orquesta el arranque, solicita los datos al servicio asíncrono y los envía a la UI.

```javascript
import { obtenerPublicaciones } from "./services/gestorExample.js";
import { pintarPublicaciones } from "./ui/mostrarUI.js";

const inicializarApp = async () => {
    // 1. Llama al gestor para traer los datos de la API y guardarlos en Data
    const publis = await obtenerPublicaciones();

    // 2. Le pasa la lista procesada a la capa de UI para pintar en el DOM
    if (publis) {
        pintarPublicaciones(publis);
    }
};

inicializarApp();

```

---

## ⚡ Comandos Útiles

| Entorno | Comando | Función |
| --- | --- | --- |
| **Laravel** | `php artisan route:list` | Muestra todas las rutas registradas en la API. |
| **Laravel** | `php artisan make:controller PublicacionController --api` | Crea un controlador RESTful para la API. |
| **Vite** | `npm run dev` | Inicia el servidor de desarrollo del Frontend. |

```

```
