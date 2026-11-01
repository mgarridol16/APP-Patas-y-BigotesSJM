# Sprint 1 — Patas y Bigotes

Ya tenemos las 54 historias de usuario en `historias.md`, las 9 necesidades en `necesidades.md` y ya hemos elegido metodología (Scrum con sprints de una semana, ver `decision-metodologica.md`). Ahora toca montar el primer sprint: priorizar el backlog, elegir lo que entra, estimar y definir cuándo una historia está terminada.

El sprint va de lunes a domingo. Somos 3, así que el sprint es de equipo, no de una persona: la capacidad y las ceremonias se piensan para los 3.

---

## Fase 1. Los roles (y quién los lleva)

Scrum define tres roles, y en nuestro equipo de 3 los cubrimos así:

| Rol | En qué consiste | Quién lo hace en Patas y Bigotes |
| --- | --- | --- |
| Product Owner | Representa a la protectora, ordena el backlog, decide qué aporta más valor y qué va primero | Uno de los 3, rotando por sprint |
| Scrum Master | Se asegura de que se siga el método, detecta bloqueos y facilita las ceremonias | El siguiente de la rotación |
| Developers | Deciden cómo hacer el trabajo, en qué trozos dividirlo y cuánto pueden asumir | Los 3, todos programamos |

La asignación concreta de PO y Scrum Master la cerramos en la sprint planning. Los Developers somos los 3 sobre los dos repositorios (backend Laravel y frontend Vite), y la rama por historia es la que nos evita pisarnos.

La pregunta clave del enunciado: ¿quién decide cuántas historias entran? En Scrum lo deciden los Developers (el PO prioriza, pero no impone cuánto cabe). Igual aquí: el PO ordena por valor, y los 3 calculamos con honestidad cuántas horas reales tenemos de la semana; de ahí sale lo que cabe.

---

## Fase 2. El backlog priorizado

Parto de las 54 historias de `historias.md`. Para ordenarlas me pregunto lo que dice el enunciado:

- ¿Qué necesita primero el usuario? → Poder entrar a la aplicación con su perfil: todo lo demás está protegido por autenticación y permisos.
- ¿Qué funcionalidad aporta más valor? → Los animales: es el corazón de una protectora; sin fichas de animales no hay historia, ni adopción, ni informes.
- ¿Hay dependencias? → Sí, y ya las tenemos vistas: N5 (adopción) necesita N1 (animales disponibles) y N9 (adoptantes con perfil); N4 (limpieza) necesita N2 (instalaciones) y N3 (trabajadores); N6 (chat) necesita N9; N7 y N8 consumen todo lo anterior.
- ¿Qué forma parte del MVP? → N9 (acceso y perfiles) + N1 (animales) + N2 básico (instancias y alojamientos). Con eso ya existe una protectora mínima usable.
- ¿Qué depende de decisiones pendientes? → Los tres algoritmos (compatibilidad, priorización, simulación) dependen de bocetar su diseño antes de programar; eso lo preparamos en paralelo, no bloquea el sprint.

Orden resultante (lo que más valor da primero y sin dependencias insatisfechas):

1. HU-50 Iniciar sesión con token (N9)
2. HU-54 Control de acceso por perfil (N9)
3. HU-51 Cerrar sesión (N9)
4. HU-53 Gestionar usuarios y roles (N9)
5. HU-49 Registrarme como adoptante (N9)
6. HU-01 Dar de alta un animal (N1)
7. HU-03 Consultar fichas y listar animales (N1)
8. HU-02 Editar la ficha de un animal (N1)
9. HU-05 Registrar acontecimientos en el historial (N1)
10. HU-52 Cambiar contraseña y fotografía (N9)
11. HU-06 Consultar el historial filtrado (N1)
12. HU-04 Desactivar un animal (N1)
13. HU-07 Crear instalaciones (N2)
14. HU-09 Asignar animales a un habitáculo (N2)
15. HU-10 Impedir superar la capacidad (N2)
16. HU-11 Impedir alojamientos incompatibles (N2)
17. HU-08 Editar o desactivar instalaciones (N2)
18. HU-12 Plano de instalaciones en tiempo real (N2)
19. (resto del backlog: N3, N4, N5, N6, N7, N8...)

---

## Fase 3. El objetivo de este sprint

No empezamos cogiendo historias al azar. Nos fijamos un objetivo:

> **Objetivo: que un usuario con rol pueda entrar a la aplicación con su perfil, y que el equipo pueda dar de alta, listar y registrar el historial de los animales, con las instalaciones básicas para alojarlos.**

Con eso en mente, las historias que entran son:

| Historia | Entra | Por qué |
| --- | --- | --- |
| HU-50 Iniciar sesión con token | Sí | Base de todo: sin login no hay nada |
| HU-54 Control de acceso por perfil | Sí | Sin permisos por rol no podemos distinguir los 4 perfiles |
| HU-51 Cerrar sesión | Sí | Completa el ciclo de sesión y es barato |
| HU-53 Gestionar usuarios y roles | Sí | El administrador necesita poder crear usuarios de prueba |
| HU-01 Dar de alta un animal | Sí | El corazón de la app |
| HU-03 Listar y filtrar animales | Sí | Sin listar, el alta no se puede comprobar |
| HU-05 Registrar acontecimientos en el historial | Sí | El historial es un punto clave del enunciado |
| HU-07 Crear instalaciones | Sí | Base de N2 y necesaria para alojamientos |
| HU-09 Asignar animales a un habitáculo | Sí | Da sentido a las instalaciones |
| HU-10 Impedir superar la capacidad | Sí | Regla de negocio simple y valorada |
| El resto | No | N3, N4, N5, N6 y lo demás de N1/N2 entran en sprints siguientes |

Son 10 historias. Suenan a muchas, pero son la base: la mayoría son CRUD con permisos y comparten infraestructura (roles, tokens, base de datos, capas del frontend). La decisión de cuántas entran de verdad la toman los Developers en la Fase 4, con las horas.

---

## Fase 4. El sprint backlog: historias descompuestas

Cada historia la descomponemos en tareas concretas y les ponemos horas. Los story points van en la historia, las horas van en las tareas.

Además, antes de tocar código hay una **tarea de infraestructura del sprint** (la parte de "planificación previa" que pide el enunciado):

| Tarea de infraestructura | Responsable | Estimación |
| --- | --- | --- |
| Montar el tablero en GitHub Projects con las 54 historias como issues | Scrum Master | 2 h |
| Crear las ramas por historia y acordar el flujo (rama → PR → main) | Los 3 | 2 h |
| Diseño inicial de la base de datos (entidades y relaciones) | Los 3 | 4 h |
| Wireframes de las pantallas del sprint (login, alta animal, lista, historial, instalaciones) | Los 3 | 4 h |
| Guía de estilos + mapa de navegación | 1 de los 3 | 3 h |
| **Total infraestructura** | | **15 h** |

### HU-50 — Iniciar sesión con token (5 SP)

| Tarea | Estimación |
| --- | --- |
| Migraciones y modelo de usuario con rol (backend) | 2 h |
| Endpoint de login con Sanctum y validación | 3 h |
| Pantalla de login en el frontend (form + provider) | 2 h |
| Guardar el token y usarlo en las peticiones | 1,5 h |
| Probar con los criterios de aceptación | 1,5 h |
| **Total** | **10 h** |

### HU-54 — Control de acceso por perfil (5 SP)

| Tarea | Estimación |
| --- | --- |
| Definir abilities por rol (admin, personal, veterinario, adoptante) | 3 h |
| Protección de rutas por ability (backend) | 3 h |
| Navegación del frontend según rol | 2 h |
| Probar que cada perfil ve solo lo suyo | 2 h |
| **Total** | **10 h** |

### HU-51 — Cerrar sesión (1 SP)

| Tarea | Estimación |
| --- | --- |
| Endpoint de logout + revocación del token | 1 h |
| Botón de logout en el frontend | 1 h |
| Probar | 0,5 h |
| **Total** | **2,5 h** |

### HU-53 — Gestionar usuarios y roles (3 SP)

| Tarea | Estimación |
| --- | --- |
| Endpoints de usuarios (alta, edición, desactivación) con validación | 4 h |
| Pantalla de gestión de usuarios (solo admin) | 3 h |
| Probar con los criterios de aceptación | 1,5 h |
| **Total** | **8,5 h** |

### HU-01 — Dar de alta un animal (5 SP)

| Tarea | Estimación |
| --- | --- |
| Migraciones, modelo y relaciones de animal | 3 h |
| Endpoint de alta con validación (especies, estados) | 3 h |
| Pantalla de alta con formulario (frontend) | 3 h |
| Subida de fotografía (placeholder por ahora) | 1 h |
| Probar con los criterios de aceptación | 1,5 h |
| **Total** | **11,5 h** |

### HU-03 — Listar y filtrar animales (2 SP)

| Tarea | Estimación |
| --- | --- |
| Endpoint de listado con filtros (especie, estado, zona) | 2 h |
| Pantalla de listado con filtros (frontend) | 2 h |
| Probar con distintos filtros | 1 h |
| **Total** | **5 h** |

### HU-05 — Registrar acontecimientos en el historial (5 SP)

| Tarea | Estimación |
| --- | --- |
| Migraciones y modelo de historial (relación con animal) | 2,5 h |
| Endpoint de registro de acontecimientos | 2,5 h |
| Pantalla de historial con formulario (frontend) | 3 h |
| Probar con los criterios de aceptación | 1,5 h |
| **Total** | **9,5 h** |

### HU-07 — Crear instalaciones (3 SP)

| Tarea | Estimación |
| --- | --- |
| Migraciones, modelo y zonas de instalaciones | 2 h |
| Endpoint de alta con validación | 2 h |
| Pantalla de alta (frontend) | 2 h |
| Probar | 1 h |
| **Total** | **7 h** |

### HU-09 — Asignar animales a un habitáculo (3 SP)

| Tarea | Estimación |
| --- | --- |
| Relación animal-instalación en la base de datos | 1 h |
| Endpoint de asignación/retirada | 2,5 h |
| Pantalla de asignación (frontend) | 2,5 h |
| Probar | 1 h |
| **Total** | **7 h** |

### HU-10 — Impedir superar la capacidad (2 SP)

| Tarea | Estimación |
| --- | --- |
| Regla de capacidad en el backend (validación) | 2 h |
| Mensaje de error en el frontend + solo ofrecer jaulas con hueco | 1,5 h |
| Probar intentando llenar una jaula | 1 h |
| **Total** | **4,5 h** |

**Suma total estimada del sprint: 15 h (infraestructura) + 10 + 10 + 2,5 + 8,5 + 11,5 + 5 + 9,5 + 7 + 7 + 4,5 = 80,5 h.**

### ¿Cuánto cabe de verdad?

Cada uno de los 3 tiene unas 10-15 h reales a la semana. Con las semanas de exámenes de por medio y aplicando un 80% de eficiencia, contamos con **unas 8 h efectivas por persona → 24 h de equipo por semana**.

80,5 h no caben en una semana de equipo. Aquí es donde un Scrum diría "el sprint no cabe, hay que cortar", y así lo hacemos, recortando por lo menos valioso:

1. **Primer recorte:** de las 10 historias de codeo, nos quedamos con las 5 de la base (HU-50, HU-54, HU-51, HU-01, HU-03 = 39 h) + 15 h de infraestructura = 54 h. Sigue sin caber.
2. **Segundo recorte:** nos quedamos con el ciclo completo de sesión (HU-50 + HU-54 + HU-51 = 22,5 h) + 15 h de infraestructura = 37,5 h. Sigue sin caber.
3. **Corte final, siendo honestos:** el sprint que cabe en 24 h es este:

| Entra | Horas |
| --- | --- |
| Infraestructura (tablero, ramas, diseño BD, wireframes, guía de estilos) | 15 h |
| HU-50 Iniciar sesión con token | 10 h |
| **Total** | **25 h** |

Con 24-25 h el sprint es **acceso completo (login + token) sobre la base del proyecto**, y HU-54, HU-51, HU-01 y HU-03 son las primeras del backlog esperando la semana siguiente.

Suena a poco, pero es la primera semana del proyecto: la infraestructura (tablero, ramas, base de datos, wireframes) es exigencia del enunciado y hay que hacerla una vez. Prefiero un sprint pequeño entregado entero a uno grande a medias, y al final de la semana sabré mi **velocity real** (SP conseguidos), que es lo que de verdad sirve para planificar la semana 2 con datos y no con intuición.

Sobre estimar con Planning Poker: esta vez sí hay con quién comparar. Los 3 estimamos cada historia en secreto y discutimos las diferencias; los story points salen de esa discusión (complejidad, novedad técnica, dependencias). Por ejemplo, HU-50 son 5 SP no por líneas de código, sino porque Sanctum + abilities + capa de providers del frontend es nuevo para el equipo.

---

## Fase 5. Definition of Done

¿Cuándo podemos decir que una historia está terminada? Nuestra definición:

Una historia está **Done** cuando:

1. Cumple todos sus criterios de aceptación.
2. Está implementada y se ve funcionando en la aplicación (backend + frontend).
3. Tiene pruebas: tests de integración en el backend y tests Vitest en el frontend donde aplique.
4. No existen errores conocidos que impidan usarla.
5. El código está en su rama con issue asociado e integrado en `main` por pull request.
6. La documentación asociada está actualizada si hace falta.

Cambio respecto a un proyecto individual: "revisada por otro miembro del equipo" vuelve a ser real, porque somos 3 — la pull request la revisa otro antes de mergear.

Y ojo: Done no significa "he terminado de programar". Significa que funciona entera, con pruebas, sin errores conocidos y con el código integrado.

---

## Fase 6. Cómo montamos el tablero en GitHub Projects

### Paso 1. Crear el proyecto

1. Nos vamos al repositorio en GitHub.
2. Pestaña **Projects** (arriba del todo).
3. **New project** → plantilla **Board** (la de tablero, con columnas).
4. Nombre: `Patas y Bigotes - Tablero`.

### Paso 2. Crear las columnas

- **Backlog** — las 54 historias sin priorizar.
- **To Do** — historias priorizadas, definidas y con sus subtareas, esperando su sprint.
- **In Progress** — lo que estamos haciendo ahora. Límite: **máximo 2 tarjetas por persona**.
- **Review** — terminadas de programar, pendientes de pruebas y de revisión por un compañero.
- **Done** — historias que cumplen la Definition of Done.

### Paso 3. Crear los issues

Por cada historia:

1. **Issues → New issue**.
2. Título: `HU-50 — Iniciar sesión con token (5 SP)`.
3. En el cuerpo: la historia de usuario, sus criterios de aceptación y la tabla de subtareas con horas.
4. Guardo y la añado al tablero: botón **Projects** (arriba a la derecha) → `Patas y Bigotes - Tablero` → columna **Backlog**.

### Paso 4. Etiquetas

Una por épica: `animales`, `instalaciones`, `personal`, `limpieza`, `adopcion`, `chat`, `informes`, `simulacion`, `acceso`.
Una por sprint: `sprint-1` (para las que entran ahora).

### Paso 5. Ramas

Una rama por historia: `HU-50-login-token`, `HU-54-control-acceso`, etc. Cada pull request enlaza la rama con su issue, que es lo que pide el enunciado (asociación de ramas a historias).

### Paso 6. Priorizar y arrancar

1. Pasamos las 54 historias al **Backlog**.
2. Movemos al **To Do** las 10 del backlog priorizado de la Fase 3; a la que entra en el sprint (HU-50) le ponemos `sprint-1`.
3. Al empezar a trabajar en HU-50, pasa a **In Progress**.
4. Al terminar de programarla, a **Review**: pruebas + revisión de un compañero.
5. Si cumple la Definition of Done, a **Done**.

### Paso 7. Cerrar el sprint

Al final de la semana (sprint review + retrospectiva):

- Cuento los SP de las historias en **Done**: eso es mi **velocity** real.
- Comparo: planifiqué 5 SP (HU-50), ¿los alcancé?
- Lo apunto en `sprint-1.md` y sirve para planificar la semana 2 con un dato real.

---

## Resumen del Sprint 1

| Concepto | Valor |
| --- | --- |
| Objetivo | Base del proyecto: infraestructura + acceso con token |
| Historias planificadas en codeo | HU-50 (5 SP) |
| Trabajo adicional | Infraestructura: tablero, ramas, diseño BD, wireframes, guía de estilos (15 h) |
| Horas estimadas | 25 h |
| Capacidad efectiva del equipo | ~24 h (3 × 8 h) |
| Próximas del backlog | HU-54, HU-51, HU-01, HU-03, HU-53, HU-49... |
| Velocity real | Se rellena al terminar el sprint |
