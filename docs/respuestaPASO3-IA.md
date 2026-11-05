# Análisis de necesidades

## N1 — Gestión de animales

### 1. Problema que intenta resolver

La protectora acumula animales con historiales médicos incompletos y sin un registro central de cada uno. Necesita una ficha completa y un historial cronológico por animal para no perder información de su estancia.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Dar de alta un animal con su ficha completa (nombre, fotografía, especie, raza o características físicas, fecha de nacimiento aproximada y edad, sexo, tamaño, peso, fecha y motivo de entrada, estado actual, carácter y comportamiento, compatibilidades, necesidades especiales y observaciones).
- Editar la ficha de un animal.
- Consultar fichas y listar animales.
- Desactivar/eliminar un animal contemplando sus registros asociados (historial, adopciones).
- Registrar acontecimientos en el historial del animal (entrada, vacunaciones, desparasitaciones, revisiones, enfermedades, incidencias, solicitudes de adopción, adopción) indicando fecha, tipo, descripción y usuario responsable.
- Consultar el historial completo y filtrarlo por tipo de acontecimiento o intervalo de fechas.

### 3. Usuarios implicados

- **Personal de la protectora:** da de alta y edita fichas, registra observaciones y acontecimientos.
- **Veterinarios:** registran la parte clínica del historial (revisiones, diagnósticos, tratamientos).
- **Administrador:** gestiona los animales y consulta historiales.
- **Adoptantes:** consultan únicamente los animales disponibles para adopción (relacionado con N5).

### 4. Ambigüedades / información que falta

- El enunciado indica estados "en acogida, en tratamiento, disponible para adopción, reservado, adoptado, **etc.**": ¿qué lista exacta de estados se usará?
- "Especie: perro, gato, conejo, ave **u otras**": ¿se modela un catálogo de especies o un campo libre?
- ¿Quién decide que un animal pasa a "disponible para adopción"?
- ¿Qué significa exactamente "su eliminación deberá contemplar la existencia de historiales": desactivación lógica, eliminación bloqueada, o cascada con conservación?
- ¿El historial de un animal adoptado sigue siendo consultable?

### 5. Posibles requisitos funcionales

- **RF-N1.1:** El sistema deberá permitir dar de alta un animal con su ficha completa.
- **RF-N1.2:** El sistema deberá permitir editar la ficha de un animal.
- **RF-N1.3:** El sistema deberá permitir consultar las fichas y listar los animales.
- **RF-N1.4:** El sistema deberá permitir desactivar un animal sin perder sus registros asociados.
- **RF-N1.5:** El sistema deberá permitir registrar acontecimientos en el historial del animal con fecha, tipo, descripción y usuario responsable.
- **RF-N1.6:** El sistema deberá permitir consultar el historial filtrado por tipo de acontecimiento o intervalo de fechas.

### 6. Requisitos no funcionales

- Los datos clínicos restringidos no serán modificables por perfiles sin permiso (el enunciado lo exige para el personal, por lo que aplica también al resto de registros).

---

## N2 — Gestión de instalaciones y jaulas

### 1. Problema que intenta resolver

La protectora no controla de verdad la ocupación de sus zonas ni el estado de sus jaulas. Necesita registrar instalaciones, controlar sus capacidades y ver en tiempo real el estado de cada habitáculo.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Crear instalaciones y habitáculos (identificador, capacidad máxima, estado de limpieza, estado de mantenimiento, observaciones, fecha de la última limpieza y fecha de la próxima limpieza prevista).
- Editar y desactivar instalaciones.
- Asignar animales a un habitáculo.
- Impedir superar la capacidad máxima de un habitáculo.
- Impedir alojamientos incompatibles.
- Consultar un plano o vista general con indicadores visuales de estado (ocupado, libre, pendiente de limpieza, en mantenimiento, reservado para aislamiento) actualizada en tiempo real.

### 3. Usuarios implicados

- **Administrador:** crea, modifica y desactiva instalaciones; consulta el plano.
- **Personal de la protectora:** consulta el plano y los detalles de cada instalación; puede asignar animales (pendiente de confirmar, ver preguntas abiertas).
- **Adoptantes y veterinarios:** no se les atribuye el enunciado ninguna función sobre instalaciones.

### 4. Ambigüedades / información que falta

- ¿Qué reglas concretas definen un "alojamiento incompatible"? El enunciado dice "las restricciones necesarias" sin definirlas (¿estado de salud, especie, carácter, cuarentena?).
- ¿Quién puede asignar un animal a un habitáculo: solo el administrador o también el personal?
- Al desactivar una instalación con animales alojados, ¿deben trasladarse antes o la operación se bloquea?
- ¿El estado del plano se actualiza por el mismo canal de WebSockets que el chat o por otro mecanismo?

### 5. Posibles requisitos funcionales

- **RF-N2.1:** El sistema deberá permitir crear instalaciones indicando al menos identificador, capacidad máxima y zona.
- **RF-N2.2:** El sistema deberá permitir editar y desactivar instalaciones.
- **RF-N2.3:** El sistema deberá permitir asignar animales a un habitáculo.
- **RF-N2.4:** El sistema deberá impedir superar la capacidad máxima de un habitáculo.
- **RF-N2.5:** El sistema deberá impedir alojamientos incompatibles.
- **RF-N2.6:** El sistema deberá mostrar un plano o vista general de las instalaciones con su estado.

### 6. Requisitos no funcionales

- **RNF-N2.1:** El estado del plano deberá actualizarse en tiempo real sin necesidad de recargar la página.

---

## N3 — Gestión de personal y veterinarios

### 1. Problema que intenta resolver

Hay turnos solapados y sin control de disponibilidad. La protectora necesita gestionar a su equipo: quién trabaja, quién está disponible y qué veterinario atiende a qué animal.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Registrar personal y veterinarios con nombre, datos de contacto, especialidad o puesto, disponibilidad y estado.
- Editar, consultar y desactivar trabajadores.
- Gestionar disponibilidad y turnos.
- Vincular veterinarios con los animales que atienden.

### 3. Usuarios implicados

- **Administrador:** es el único al que el enunciado atribuye la gestión de empleados y veterinarios.
- **Personal y veterinarios:** son la entidad gestionada; usan la aplicación según su perfil (N9).

### 4. Ambigüedades / información que falta

- ¿Cómo se modela la disponibilidad: calendario por fechas, franjas semanales, o un estado simple?
- ¿Qué ocurre con las tareas asignadas a un trabajador que se desactiva o no viene a su turno?
- ¿Un veterinario puede estar vinculado a varios animales a la vez? (el enunciado sugiere que sí, "animales que atienden", pero no lo dice explícitamente).

### 5. Posibles requisitos funcionales

- **RF-N3.1:** El sistema deberá permitir registrar trabajadores (personal y veterinarios) con sus datos de gestión.
- **RF-N3.2:** El sistema deberá permitir editar, consultar y desactivar trabajadores.
- **RF-N3.3:** El sistema deberá permitir gestionar la disponibilidad y los turnos de los trabajadores.
- **RF-N3.4:** El sistema deberá permitir vincular veterinarios con los animales que atienden.

### 6. Requisitos no funcionales

- No se deducen directamente del enunciado, salvo la transversal de control de acceso (solo el administrador gestiona al equipo).

---

## N4 — Limpieza y mantenimiento

### 1. Problema que intenta resolver

Las tareas de limpieza se olvidan y no hay criterio para decidir cuál es más urgente. El sistema debe planificar, asignar, ejecutar y priorizar el mantenimiento de las instalaciones.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Crear tareas de limpieza, desinfección y mantenimiento manualmente (tipo, instalación, fecha y hora previstas, duración estimada, prioridad, trabajador(es), estado, observaciones, fecha y hora de finalización real).
- Generar tareas automáticamente por reglas (intervalo desde la última actuación; tareas extraordinarias cuando un animal abandona una instalación o se detecta una incidencia).
- Asignar tareas a un trabajador o a varios.
- Cambiar el estado de las tareas (pendiente, en progreso, finalizada, cancelada) con actualización en tiempo real.
- Priorizar las tareas mediante un algoritmo (riesgo sanitario, tiempo transcurrido desde la última limpieza, tipo de animal alojado, presencia de animales enfermos, urgencia de la incidencia, disponibilidad del personal).
- Consultar el historial de limpieza de cada instalación.

### 3. Usuarios implicados

- **Personal de la protectora:** consulta sus tareas, las inicia, las finaliza con observaciones y registra incidencias.
- **Administrador:** supervisa, asigna y prioriza.
- **Sistema:** genera tareas automáticas y calcula la prioridad (el algoritmo es decisión del equipo, justificada).

### 4. Ambigüedades / información que falta

- El enunciado deja a elección del equipo las reglas de generación automática y el algoritmo de priorización: no es ambigüedad, es **grados de libertad que deberemos justificar por escrito**.
- ¿Quién marca la prioridad inicial de una tarea manual: el creador o el algoritmo?
- ¿Una tarea se cancela manualmente o también por regla (por ejemplo, si la instalación se desactiva)?

### 5. Posibles requisitos funcionales

- **RF-N4.1:** El sistema deberá permitir crear tareas de limpieza y mantenimiento manualmente.
- **RF-N4.2:** El sistema deberá generar tareas automáticamente según reglas configurables.
- **RF-N4.3:** El sistema deberá permitir asignar tareas a uno o varios trabajadores.
- **RF-N4.4:** El sistema deberá permitir cambiar el estado de una tarea y observarlo en tiempo real.
- **RF-N4.5:** El sistema deberá proponer un orden de tareas mediante un algoritmo de priorización.
- **RF-N4.6:** El sistema deberá permitir consultar el historial de limpieza de cada instalación.

### 6. Requisitos no funcionales

- **RNF-N4.1:** Los cambios de estado de las tareas deberán ser visibles en tiempo real.
- **RNF-N4.2:** Los criterios y pesos del algoritmo de priorización deberán estar documentados y justificados.

---

## N5 — Proceso de adopción

### 1. Problema que intenta resolver

Las adopciones se deciden por orden de llegada o por apariencia. La protectora quiere recomendar los animales que mejor encajan con cada hogar y gestionar el proceso completo de la solicitud a la adopción formalizada.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Registro de adoptantes con perfil de hogar (tipo y superficie de vivienda, jardín/terraza, composición familiar, niños y rangos de edad, otros animales, experiencia, tiempo disponible, nivel de actividad, preferencias de tamaño/especie/edad y necesidades especiales que puede atender).
- Modificar las preferencias del perfil en cualquier momento.
- Calcular la compatibilidad animal-adoptante (sistema de puntuación, ponderación o clasificación).
- Mostrar una lista ordenada de recomendaciones con el grado de compatibilidad y los motivos, excluyendo incompatibilidades importantes.
- Iniciar una solicitud de adopción desde la ficha del animal.
- Gestionar los estados de la solicitud (pendiente de revisión, en estudio, entrevista pendiente, aprobada, rechazada, cancelada, adopción formalizada) con revisión por el personal autorizado, consulta del perfil del adoptante y observaciones.
- Formalizar la adopción evitando que dos usuarios lo hagan simultáneamente sobre el mismo animal.
- Registrar seguimientos posteriores a la adopción.

### 3. Usuarios implicados

- **Adoptantes:** perfil de hogar, recomendaciones, solicitudes y estado de sus solicitudes.
- **Personal autorizado y administrador:** revisan solicitudes, aprueban, rechazan y formalizan.
- **Personal y veterinarios:** pueden registrar seguimientos posteriores.

### 4. Ambigüedades / información que falta

- El algoritmo de compatibilidad (factores, pesos, umbral de exclusión) es **decisión del equipo, justificada**, no ambigüedad del enunciado.
- ¿Quién formaliza la adopción: personal, veterinarios o solo administrador?
- ¿Qué ocurre con la solicitud (estado) cuando el animal pasa a "reservado"?
- ¿Los seguimientos posteriores los hace el personal, el veterinario o ambos?
- ¿Una solicitud rechazada permite volver a solicitar el mismo animal más adelante?

### 5. Posibles requisitos funcionales

- **RF-N5.1:** El sistema deberá permitir a los adoptantes registrar y editar un perfil con las características de su hogar.
- **RF-N5.2:** El sistema deberá calcular la compatibilidad entre cada animal disponible y cada adoptante.
- **RF-N5.3:** El sistema deberá mostrar recomendaciones ordenadas con grado de compatibilidad y motivos, excluyendo incompatibilidades importantes.
- **RF-N5.4:** El sistema deberá permitir iniciar una solicitud de adopción desde la ficha del animal.
- **RF-N5.5:** El sistema deberá permitir gestionar los estados de la solicitud y registrar observaciones.
- **RF-N5.6:** El sistema deberá permitir formalizar una adopción, dejando de estar el animal disponible.
- **RF-N5.7:** El sistema deberá evitar que dos usuarios formalicen simultáneamente la adopción del mismo animal.
- **RF-N5.8:** El sistema deberá permitir registrar seguimientos posteriores a la adopción.

### 6. Requisitos no funcionales

- **RNF-N5.1:** La puntuación de compatibilidad deberá acompañarse de una explicación de los factores que la justifican (el enunciado lo exige explícitamente).
- **RNF-N5.2:** La recomendación automática no implicará aprobación automática de la adopción.

---

## N6 — Comunicación en tiempo real (chat)

### 1. Problema que intenta resolver

Los mensajes se pierden entre decenas de conversaciones y el personal no puede consultar con rapidez a los veterinarios, sobre todo a los externos que no se desplazan.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Iniciar conversaciones entre personal y veterinarios (y entre trabajadores, según el perfil de personal).
- Enviar y recibir mensajes con texto y, opcionalmente, fotografías o documentos.
- Identificación del emisor y del destinatario, fecha y hora de cada mensaje.
- Indicadores de mensajes leídos o pendientes y notificaciones de nuevos mensajes.
- Control de acceso a las conversaciones según el perfil.
- Actualización en tiempo real mediante WebSockets.
- Consultas veterinarias a distancia: consulta vinculada a un animal, con descripción, adjuntos y estado (abierta, en revisión, respondida, cerrada), recomendaciones vinculadas al animal y acceso directo a la ficha del animal desde la conversación.

### 3. Usuarios implicados

- **Personal de la protectora:** inicia conversaciones y consultas.
- **Veterinarios:** responden, solicitan información adicional y dejan recomendaciones.
- **Administrador:** revisa conversaciones cuando sus permisos lo permiten.
- **Adoptantes:** el enunciado no les atribuye el chat.

### 4. Ambigüedades / información que falta

- "adjuntar fotografías o documentos **si la aplicación lo permite**": ¿son obligatorios en el alcance o opcionales? ¿Qué formatos y tamaño máximo?
- ¿Las conversaciones son siempre 1 a 1 o pueden ser grupales?
- ¿El administrador ve todas las conversaciones o solo las de su competencia?
- ¿Qué información de la consulta a distancia puede ver cada perfil (por ejemplo, ¿el adoptante ve las recomendaciones)?

### 5. Posibles requisitos funcionales

- **RF-N6.1:** El sistema deberá permitir iniciar conversaciones entre personal y veterinarios.
- **RF-N6.2:** El sistema deberá permitir enviar y recibir mensajes con texto y adjuntos.
- **RF-N6.3:** El sistema deberá actualizar los mensajes en tiempo real mediante WebSockets.
- **RF-N6.4:** El sistema deberá indicar mensajes leídos/pendientes y notificar mensajes nuevos.
- **RF-N6.5:** El sistema deberá controlar el acceso a las conversaciones según el perfil.
- **RF-N6.6:** El sistema deberá permitir gestionar consultas veterinarias a distancia vinculadas a un animal, con estado y recomendaciones.

### 6. Requisitos no funcionales

- **RNF-N6.1:** La comunicación deberá ser en tiempo real sin recargar la página.
- **RNF-N6.2:** Los usuarios solo podrán acceder a conversaciones en las que participan.

---

## N7 — Informes y estadísticas

### 1. Problema que intenta resolver

El administrador no tiene visión general del funcionamiento de la protectora: ocupación, tareas, incidencias, adopciones y estancias.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Consultar estadísticas generales: animales acogidos, disponibles para adopción, adoptados en un periodo, ocupación de las instalaciones, tareas pendientes y finalizadas, incidencias abiertas, revisiones veterinarias pendientes, distribución de tareas entre el personal, solicitudes de adopción según su estado y tiempo de estancia de los animales.
- Filtrar los resultados por fechas, especie, zona o estado.
- Representar los datos con gráficos visuales.

### 3. Usuarios implicados

- **Administrador:** único usuario al que el enunciado atribuye la consulta de informes.

### 4. Ambigüedades / información que falta

- "Se valorará la incorporación de gráficos": ¿son obligatorios para la evaluación o un extra? (pregunta para el profesor).
- ¿Los informes se generan sobre el estado actual, sobre un intervalo histórico, o ambos?

### 5. Posibles requisitos funcionales

- **RF-N7.1:** El sistema deberá permitir consultar las estadísticas generales de la protectora.
- **RF-N7.2:** El sistema deberá permitir filtrar los resultados por fechas, especie, zona o estado.
- **RF-N7.3:** El sistema deberá representar los datos con gráficos visuales.

### 6. Requisitos no funcionales

- No se deducen adicionales del enunciado.

---

## N8 — Simulación de funcionamiento

### 1. Problema que intenta resolver

Antes de que un problema ocurra de verdad (ausencias, llegadas masivas, incidencias), el administrador quiere comprobar cómo se comportaría la protectora y qué decisiones tomar.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Definir un escenario de simulación (llegada de nuevos animales, aumento de ocupación, incidencia sanitaria, ausencia de trabajadores, acumulación de tareas, necesidad de traslados, falta de disponibilidad de instalaciones).
- Calcular las consecuencias del escenario (tareas sin cubrir, instalaciones con mayor prioridad, nueva distribución del trabajo).
- Generar un informe con los resultados y las propuestas.

### 3. Usuarios implicados

- **Administrador:** único perfil que puede lanzar simulaciones.

### 4. Ambigüedades / información que falta

- El diseño del algoritmo de simulación y sus criterios es **decisión del equipo, justificada**, no ambigüedad.
- ¿La simulación opera sobre una copia de los datos o sobre los reales sin persistir cambios?
- ¿El informe de simulación se puede exportar o conservar?

### 5. Posibles requisitos funcionales

- **RF-N8.1:** El sistema deberá permitir definir un escenario de simulación con sus factores.
- **RF-N8.2:** El sistema deberá calcular las consecuencias del escenario sobre las tareas y las instalaciones.
- **RF-N8.3:** El sistema deberá generar un informe con los resultados y las propuestas de actuación.

### 6. Requisitos no funcionales

- **RNF-N8.1:** La simulación no deberá modificar los datos reales de la protectora.

---

## N9 — Acceso y perfiles de usuario

### 1. Problema que intenta resolver

Cada perfil debe ver y hacer solo lo que le corresponde, y los usuarios necesitan entrar, salir y cuidar su propio perfil.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Registro de adoptantes (usuarios externos).
- Inicio y cierre de sesión con token.
- Modificar contraseña y fotografía del perfil (todos los usuarios, dentro de sus permisos).
- Control de acceso por rol (abilities) para que cada perfil solo acceda a sus funcionalidades.
- Gestión de usuarios y roles por parte del administrador (alta, edición, consulta y desactivación).

### 3. Usuarios implicados

- **Todos los usuarios** (administrador, personal, veterinarios, adoptantes): registro/login, sesión y su propio perfil.
- **Administrador:** gestiona usuarios y roles del resto.

### 4. Ambigüedades / información que falta

- "dentro de los permisos que les correspondan": ¿qué perfil puede cambiar la fotografía de otro usuario?
- ¿Los perfiles internos (personal, veterinario, administrador) los crea el administrador o también se registran solos?
- ¿Al desactivar a un usuario se revocan sus tokens en curso?

### 5. Posibles requisitos funcionales

- **RF-N9.1:** El sistema deberá permitir el registro de adoptantes.
- **RF-N9.2:** El sistema deberá permitir iniciar y cerrar sesión emitiendo un token.
- **RF-N9.3:** El sistema deberá permitir modificar la contraseña y la fotografía del propio perfil.
- **RF-N9.4:** El sistema deberá controlar el acceso a las funcionalidades según el rol del usuario.
- **RF-N9.5:** El sistema deberá permitir al administrador gestionar usuarios y roles.

### 6. Requisitos no funcionales

- **RNF-N9.1:** Los usuarios únicamente podrán acceder a los datos y ejecutar las operaciones para las que tengan autorización.
- **RNF-N9.2:** Se prestará especial atención a la seguridad de la información, la protección de las rutas y la validación de los datos recibidos.

---

# Relación entre las necesidades

```text
                          ┌────────────────────────┐
                          │        Patas y Bigotes │
                          └────────────┬───────────┘
                                       │
        ┌───────────┬──────────┬───────┴───┬───────────┬───────────┐
        │           │          │           │           │           │
        ▼           ▼          ▼           ▼           ▼           ▼
       N1          N2         N3          N4          N5          N6
     Animales   Instalaciones Personal   Limpieza   Adopción     Chat
        │           │          │           │           │           │
        │           │          └─────┬─────┘           │           │
        │           │                │                 │           │
        │           └────────────────┘                 │           │
        │              (N4 depende de N2 y N3)        │           │
        │                                              │           │
        └──────────────────────┬───────────────────────┘           │
                               ▼                                    │
                  N7 (informes) y N8 (simulación)                  │
                  dependen de N1, N2, N4 y N5                      │
                                                                   │
        N9 (acceso y perfiles) es la base transversal:             │
        todas las demás necesitan usuarios autenticados            │
        y sus permisos por rol                                     │
```

- **N1, N2 y N3** son las áreas de gestión de datos principales.
- **N4** depende de N2 (instalaciones) y N3 (trabajadores a quien asignar).
- **N5** depende de N1 (animales disponibles) y de N9 (adoptantes registrados con perfil).
- **N6** depende de N9 (usuarios autenticados) y se apoya en N1 (consultas vinculadas a animales).
- **N7 y N8** consumen datos de N1, N2, N4 y N5.
- **N9** es transversal: sin acceso controlado por rol no se puede aplicar nada de lo anterior.

# Preguntas abiertas para el cliente/profesor

**Animales (N1)**
1. ¿Qué lista exacta de estados de animal utilizamos (el enunciado termina en "etc.")?
2. ¿"Especie u otras" se modela como catálogo extensible o como campo libre?
3. ¿Cómo tratamos la eliminación de un animal con registros: desactivación lógica, eliminación bloqueada o cascada conservando historial?

**Instalaciones (N2)**
4. ¿Qué reglas concretas definen un alojamiento incompatible?
5. ¿Quién puede asignar animales a un habitáculo: solo el administrador o también el personal?
6. ¿Al desactivar una instalación con animales alojados se bloquea la operación hasta trasladarlos?

**Personal y veterinarios (N3)**
7. ¿Cómo se modela la disponibilidad: por fechas, por franjas semanales o por estado?
8. ¿Qué pasa con las tareas asignadas a un trabajador ausente o desactivado?

**Limpieza (N4)**
9. ¿La prioridad inicial de una tarea manual la marca el creador o la recalcula siempre el algoritmo?

**Adopción (N5)**
10. ¿Quién puede formalizar la adopción: personal, veterinarios o solo el administrador?
11. ¿Una solicitud rechazada permite volver a solicitar el mismo animal?

**Chat (N6)**
12. ¿Los adjuntos (fotografías/documentos) son obligatorios en el alcance o opcionales? ¿Formatos y tamaño máximo?
13. ¿Las conversaciones pueden ser grupales o son siempre 1 a 1?

**Informes (N7)**
14. ¿Los gráficos son obligatorios para la primera evaluación o un extra valorado?

**Simulación (N8)**
15. ¿La simulación opera sobre una copia de los datos o sobre los reales sin persistir?

**Acceso (N9)**
16. ¿Los perfiles internos (personal, veterinario, administrador) se registran solos o solo el administrador los da de alta?
17. ¿Al desactivar un usuario se revocan sus tokens activos?

# Observación sobre el briefing

En el briefing cubrimos las 9 áreas de necesidad y los 4 perfiles, y el enunciado es mucho más detallado que el de prácticas anteriores: casi todo lo que se necesita ya está escrito en él. Las verdaderas decisiones pendientes no son requisitos, sino **los tres algoritmos que el enunciado deja a nuestra elección** (compatibilidad, priorización y simulación) y el alcance exacto de la primera evaluación. Por eso, además de las preguntas abiertas de arriba, hay que cerrar con el profesor qué se evalúa en la primera entrega.

Tampoco se deberían añadir funcionalidades que no estén en el enunciado (pagos, donaciones, email, geolocalización...), ya que el briefing las declara expresamente fuera de alcance.
