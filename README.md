# 🐾 App Patas y Bigotes SJM — Guía Fullstack (Vite + Laravel)

Proyecto **Fullstack** dividido en dos módulos principales: el frontend con **JS Vanilla + Vite** y el backend con **Laravel REST API**

---

## 📁 Estructura del Monorepo / Proyecto

```text
APP-Patas-y-BigotesSJM/
├── APIRestPatasBigotesBack/   # Proyecto Laravel (API REST + Reverb)
│   ├── app/
│   │   ├── Http/Controllers/API/
│   │   └── Models/
│   ├── routes/
│   │   └── api.php            # Rutas de la API (/api/...)
│   └── .env                   # Config local (BD, Reverb, Cloudinary, mail)
│
└── App-PatasBigotesSJM/       # Proyecto JS Vanilla con Vite
    ├── src/
    │   ├── assets/            # Recursos estáticos (logo, iconos)
    │   ├── models/            # Clases de JS (user.js, animal.js, ...)
    │   ├── services/          # Peticiones fetch / API (gestor*.js)
    │   ├── ui/                # Renderizado del DOM (mostrarUI.js)
    │   └── main*.js           # Coordinadores de eventos por vista
    ├── index.html
    └── vite.config.js
```

---

## 🛠️ Levantamiento del Entorno Local (despliegue local)

### 0. Requisitos previos (una sola vez)

- **PHP 8.3+** y **Composer** → para el backend
- **Node.js** (con npm) → para el frontend
- **MySQL** → crea la base de datos (en el `.env` es `BDD_Patas&Bigotes`)

### 1. Backend → `APIRestPatasBigotesBack`

```bash
cd APIRestPatasBigotesBack
composer install          # instala vendor/ con todas las librerías (Laravel, Sanctum, Reverb, Cloudinary, Tinker)
cp .env.example .env      # solo la primera vez
php artisan key:generate  # solo la primera vez
php artisan storage:link  # solo la primera vez: enlaza storage/ para ver las fotos subidas
php artisan migrate       # crea las tablas de la BD
php artisan db:seed       # rellena la BD: 1 admin + 10 usuarios de prueba (UserSeeder)

# Editar .env: credenciales de la BD (DB_*), Cloudinary (fotos), mail (correo de registro) y Reverb (REVERB_*)
```

### 2. Frontend → `App-PatasBigotesSJM`

```bash
cd App-PatasBigotesSJM
npm install               # instala vite, laravel-echo y pusher-js
```

### 3. Arranque: 3 terminales, en este orden

| # | Terminal | Comando | Para qué | Puerto |
| --- | --- | --- | --- | --- |
| 1 | Backend | `php artisan serve --port=8000` | La API REST (login, animales, match, turnos, instalaciones...) | 8000 |
| 2 | Backend | `php artisan reverb:start` | El servidor de websockets para el chat en tiempo real | 8080 |
| 3 | Frontend | `npm run dev` | La app en el navegador | 5173 |

```bash
# Terminal 1 (backend)
cd APIRestPatasBigotesBack
php artisan serve --port=8000

# Terminal 2 (backend, otra vez)
cd APIRestPatasBigotesBack
php artisan reverb:start

# Terminal 3 (frontend)
cd App-PatasBigotesSJM
npm run dev
```

*Primero el `serve` (sin API no va nada), después `reverb:start` (sin él el chat no conecta) y por último `npm run dev`. Cuando Vite diga `Local: http://localhost:5173/` ya puedes abrir la app.*

*Nota: Reverb se instala en el backend con `composer` y se autoaloja en el puerto 8080; El `pusher-js` y `laravel-echo` del frontend son solo los clientes que hablan ese protocolo, y los instala el `npm install`.*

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
[ Services / Gestor (fetch) ]
          │ (Transformación / Mapeo)
          ▼
[ Instancias de Clase (Model) ]
          │ (Guarda en la colección)
          ▼
[ Data / Estado Local (publisExamples.js) ]
          │ (Consulta estado)
          ▼
[ Capa UI (DOM) ]

```


### 1. El Módulo de Peticiones y Gestor (`services/gestorExample.js`)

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

### 2. El Objeto / Modelo (`models/Publicacion.js`)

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

### 3. La Capa UI (`ui/mostrarUI.js`)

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

### 4. El Controlador Principal (`mainExample.js`)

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
| **Laravel** | `php artisan serve --port=8000` | Levanta la API REST. |
| **Laravel** | `php artisan reverb:start` | Levanta el servidor de websockets (chat en tiempo real, puerto 8080). |
| **Laravel** | `php artisan route:list` | Muestra todas las rutas registradas en la API. |
| **Laravel** | `php artisan db:seed` | Rellena la BD con datos de prueba (`UserSeeder`: admin + usuarios). |
| **Laravel** | `php artisan migrate:fresh --seed` | ⚠️ Borra todas las tablas, re-migra y siembra. Solo para la BD de desarrollo. |
| **Laravel** | `php artisan test` | Ejecuta los tests PHPUnit del backend. |
| **Laravel** | `composer install` | Instala las dependencias PHP (`vendor/`). |
| **Vite** | `npm install` | Instala las dependencias del frontend (`node_modules/`). |
| **Vite** | `npm run dev` | Inicia el servidor de desarrollo del Frontend (`http://localhost:5173`). |

---

## 🌱 Seeders (datos de prueba)

Los seeders (carpeta `APIRestPatasBigotesBack/database/Seeders/`) rellenan la base de datos con datos iniciales. El seeder principal es `DatabaseSeeder`, que llama al resto con `$this->call([...])`.

| Seeder | Qué crea |
| --- | --- |
| `UserSeeder` | **1 admin** + 10 usuarios de prueba con rol `adoptante`. El admin solo se crea si no existe, así que puedes re-ejecutar el seeder sin duplicarlo. |

Credenciales del admin que genera el seeder (contraseña `password` de la `UserFactory`):

| Nombre | Email | Contraseña | Rol |
| --- | --- | --- | --- |
| Admin Patas y Bigotes | `admin@patasybigotes.com` | `password` | `admin` |

```bash
cd APIRestPatasBigotesBack

php artisan db:seed                    # ejecuta DatabaseSeeder (→ UserSeeder)
php artisan db:seed --class=UserSeeder # ejecuta solo UserSeeder
php artisan migrate:fresh --seed       # borra la BD, re-migra y siembra (⚠️ solo desarrollo)
```

La `UserFactory` (`database/Factories/UserFactory.php`) genera usuarios falsos con faker y tiene estados por rol, útiles también en tests:

```php
User::factory()->admin()->create();      // rol admin
User::factory()->veterinario()->create(); // rol veterinario
User::factory(10)->create();             // rol adoptante (por defecto)
```

---

## 🧪 Tests

El backend usa **PHPUnit** con el framework de tests de Laravel (`composer` ya lo trae). La suite se configura en `phpunit.xml` con **SQLite en memoria** (`DB_CONNECTION=sqlite`, `:memory:`), así que los tests **nunca tocan tu BD de MySQL** del `.env`. Los tests de Feature usan `RefreshDatabase` (migran y limpian la BD antes de cada test).

| Carpeta | Tipo | Para qué |
| --- | --- | --- |
| `tests/Feature/` | Feature / integración | Flujos completos: rutas, controladores, middlewares, BD. Ideales para testear la API REST. |
| `tests/Unit/` | Unitarios | Unidades pequeñas de código, sin base de datos. |

Tests actuales:

| Test | Qué comprueba |
| --- | --- |
| `tests/Feature/UserSeederTest.php` | Que el seeder crea al menos un admin, usuarios de prueba, y que re-ejecutándolo no duplica al admin. |
| `tests/Feature/UsuarioApiTest.php` | Login del admin seedeado devuelve token y rol, contraseña incorrecta → 401, el admin puede usar `/api/admin/obtenerUsers`, un `adoptante` → 403. |
| `tests/Feature/AccesoAdministradorTest.php` | Las rutas de instalaciones piden autenticación, un no-admin → 403, y el registro público siempre da rol `adoptante`. |
| `tests/Feature/InstalacionApiTest.php` | CRUD de instalaciones, asignación de animales, capacidad y alta/baja. |
| `tests/Feature/TareaFechaTest.php` | Que la tarea de limpieza usa la fecha de la instalación y la actualiza al finalizar. |
| `tests/Feature/TareaEnfermeriaTest.php` | Tareas de enfermería/veterinaria/limpieza: ocupación, trabajadores y reaperturas. |
| `tests/Unit/UserModelTest.php` | Que el modelo `User` oculta `password`/`remember_token` en `toArray()` y solo rellena campos fillable. |

```bash
cd APIRestPatasBigotesBack

php artisan test                                        # todos los tests
php artisan test --testsuite=Feature                    # solo tests Feature
php artisan test --testsuite=Unit                       # solo tests Unit
php artisan test --filter=UsuarioApi                    # filtra por nombre de clase o método
php artisan test tests/Feature/UserSeederTest.php       # un único archivo
./vendor/bin/phpunit                                    # PHPUnit directamente
```

