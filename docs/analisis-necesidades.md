# Análisis de necesidades

## Usuarios implicados

- **Administrador:** configuración y supervisión general del sistema.
- **Personal de la protectora:** cuidado diario, tareas, incidencias y comunicación.
- **Veterinarios:** información clínica, revisiones y consultas a distancia.
- **Adoptantes:** usuarios externos registrados que buscan adopción.
- **Profesores de DWS, DWEC y PI:** supervisores y evaluadores del proyecto (no son usuarios funcionales).

---

## N1 - Gestión de animales

### Problema

La protectora acumula animales con historiales médicos incompletos y sin un registro central: cada animal necesita una ficha completa y un historial cronológico de su estancia.

### Funcionalidades

- Dar de alta un animal con su ficha completa.
- Editar la ficha de un animal.
- Consultar fichas y listar animales.
- Desactivar/eliminar un animal contemplando sus registros asociados.
- Registrar acontecimientos en el historial del animal.
- Consultar el historial completo filtrado por tipo y fechas.

### Preguntas abiertas

- ¿Qué lista exacta de estados de animal usamos (el enunciado termina en "etc.")?
- ¿"Especie u otras" se modela como catálogo extensible o como campo libre?
- ¿La eliminación de un animal con registros es una desactivación lógica o está bloqueada?
- ¿Quién decide que un animal pasa a "disponible para adopción"?

### Requisitos

- **RF-N1.1:** El sistema permitirá dar de alta un animal con su ficha completa.
- **RF-N1.2:** El sistema permitirá editar la ficha de un animal.
- **RF-N1.3:** El sistema permitirá consultar las fichas y listar los animales.
- **RF-N1.4:** El sistema permitirá desactivar un animal sin perder sus registros asociados.
- **RF-N1.5:** El sistema permitirá registrar acontecimientos en el historial del animal con fecha, tipo, descripción y usuario responsable.
- **RF-N1.6:** El sistema permitirá consultar el historial filtrado por tipo de acontecimiento o intervalo de fechas.

---

## N2 - Gestión de instalaciones y jaulas

### Problema

No hay control real de la ocupación de las zonas ni del estado de las jaulas: hacen falta instalaciones registradas, capacidades respetadas y un plano visible en tiempo real.

### Funcionalidades

- Crear instalaciones y habitáculos.
- Editar y desactivar instalaciones.
- Asignar animales a un habitáculo.
- Impedir superar la capacidad y alojamientos incompatibles.
- Consultar el plano/vista general con estado en tiempo real.

### Preguntas abiertas

- ¿Qué reglas concretas definen un "alojamiento incompatible"?
- ¿Quién puede asignar animales: solo el administrador o también el personal?
- ¿Al desactivar una instalación con animales alojados se bloquea hasta trasladarlos?

### Requisitos

- **RF-N2.1:** El sistema permitirá crear instalaciones indicando al menos identificador, capacidad máxima y zona.
- **RF-N2.2:** El sistema permitirá editar y desactivar instalaciones.
- **RF-N2.3:** El sistema permitirá asignar animales a un habitáculo.
- **RF-N2.4:** El sistema impedirá superar la capacidad máxima de un habitáculo.
- **RF-N2.5:** El sistema impedirá alojamientos incompatibles.
- **RF-N2.6:** El sistema mostrará un plano o vista general de las instalaciones con su estado.

---

## N3 - Gestión de personal y veterinarios

### Problema

Hay turnos solapados y sin control: la protectora necesita saber quién trabaja, quién está disponible y qué veterinario atiende a qué animal.

### Funcionalidades

- Registrar personal y veterinarios.
- Editar, consultar y desactivar trabajadores.
- Gestionar disponibilidad y turnos.
- Vincular veterinarios con los animales que atienden.

### Preguntas abiertas

- ¿Cómo se modela la disponibilidad: por fechas, por franjas semanales o por estado?
- ¿Qué ocurre con las tareas asignadas a un trabajador que se desactiva o no acude a su turno?

### Requisitos

- **RF-N3.1:** El sistema permitirá registrar trabajadores (personal y veterinarios) con sus datos de gestión.
- **RF-N3.2:** El sistema permitirá editar, consultar y desactivar trabajadores.
- **RF-N3.3:** El sistema permitirá gestionar la disponibilidad y los turnos de los trabajadores.
- **RF-N3.4:** El sistema permitirá vincular veterinarios con los animales que atienden.

---

## N4 - Limpieza y mantenimiento

### Problema

Las tareas de limpieza se olvidan y no hay criterio para decidir cuál es más urgente: hay que planificar, asignar, ejecutar, priorizar y dejar historial.

### Funcionalidades

- Crear tareas de limpieza y mantenimiento manualmente.
- Generar tareas automáticamente por reglas.
- Asignar tareas a uno o varios trabajadores.
- Cambiar el estado de las tareas en tiempo real.
- Priorizar tareas mediante un algoritmo.
- Consultar el historial de limpieza de cada instalación.

### Preguntas abiertas

- ¿La prioridad inicial de una tarea manual la marca el creador o la recalcula siempre el algoritmo?
- ¿Una tarea se cancela manualmente o también por regla?

(El diseño concreto de las reglas de generación automática y del algoritmo de priorización no es ambigüedad: el enunciado lo deja a nuestra elección y exige justificarlo.)

### Requisitos

- **RF-N4.1:** El sistema permitirá crear tareas de limpieza y mantenimiento manualmente.
- **RF-N4.2:** El sistema generará tareas automáticamente según reglas configurables.
- **RF-N4.3:** El sistema permitirá asignar tareas a uno o varios trabajadores.
- **RF-N4.4:** El sistema permitirá cambiar el estado de una tarea y observarlo en tiempo real.
- **RF-N4.5:** El sistema propondrá un orden de tareas mediante un algoritmo de priorización.
- **RF-N4.6:** El sistema permitirá consultar el historial de limpieza de cada instalación.

---

## N5 - Proceso de adopción

### Problema

Las adopciones se deciden por orden de llegada o por apariencia: la protectora quiere recomendar los animales que mejor encajan con cada hogar y gestionar el proceso completo.

### Funcionalidades

- Registro de adoptantes con perfil de hogar.
- Editar las preferencias del perfil.
- Calcular la compatibilidad animal-adoptante.
- Mostrar recomendaciones con su grado y motivos.
- Iniciar una solicitud de adopción desde la ficha.
- Gestionar los estados de la solicitud.
- Formalizar la adopción evitando duplicados.
- Registrar seguimientos posteriores a la adopción.

### Preguntas abiertas

- ¿Quién puede formalizar la adopción: personal, veterinarios o solo el administrador?
- ¿Una solicitud rechazada permite volver a solicitar el mismo animal?
- ¿Los seguimientos posteriores los hace el personal, el veterinario o ambos?

(El diseño del algoritmo de compatibilidad —factores, pesos, umbral de exclusión— es decisión del equipo, justificada, no ambigüedad del enunciado.)

### Requisitos

- **RF-N5.1:** El sistema permitirá a los adoptantes registrar y editar un perfil con las características de su hogar.
- **RF-N5.2:** El sistema calculará la compatibilidad entre cada animal disponible y cada adoptante.
- **RF-N5.3:** El sistema mostrará recomendaciones ordenadas con grado de compatibilidad y motivos, excluyendo incompatibilidades importantes.
- **RF-N5.4:** El sistema permitirá iniciar una solicitud de adopción desde la ficha del animal.
- **RF-N5.5:** El sistema permitirá gestionar los estados de la solicitud y registrar observaciones.
- **RF-N5.6:** El sistema permitirá formalizar una adopción, dejando de estar el animal disponible.
- **RF-N5.7:** El sistema evitará que dos usuarios formalicen simultáneamente la adopción del mismo animal.
- **RF-N5.8:** El sistema permitirá registrar seguimientos posteriores a la adopción.

---

## N6 - Comunicación en tiempo real (chat)

### Problema

Los mensajes se pierden entre decenas de conversaciones y el personal no puede consultar con rapidez a los veterinarios, sobre todo a los externos.

### Funcionalidades

- Iniciar conversaciones entre personal y veterinarios.
- Enviar y recibir mensajes (texto y adjuntos).
- Actualización en tiempo real mediante WebSockets.
- Notificaciones de mensajes nuevos e indicador de leídos.
- Control de acceso a las conversaciones por perfil.
- Gestionar consultas veterinarias a distancia con estado.

### Preguntas abiertas

- ¿Los adjuntos (fotografías/documentos) son obligatorios en el alcance o opcionales?
- ¿Las conversaciones son siempre 1 a 1 o pueden ser grupales?
- ¿Qué ve exactamente el administrador cuando "revisa conversaciones cuando sus permisos lo permiten"?

### Requisitos

- **RF-N6.1:** El sistema permitirá iniciar conversaciones entre personal y veterinarios.
- **RF-N6.2:** El sistema permitirá enviar y recibir mensajes con texto y adjuntos.
- **RF-N6.3:** El sistema actualizará los mensajes en tiempo real mediante WebSockets.
- **RF-N6.4:** El sistema indicará mensajes leídos/pendientes y notificará mensajes nuevos.
- **RF-N6.5:** El sistema controlará el acceso a las conversaciones según el perfil.
- **RF-N6.6:** El sistema permitirá gestionar consultas veterinarias a distancia vinculadas a un animal, con estado y recomendaciones.

---

## N7 - Informes y estadísticas

### Problema

El administrador no tiene visión general del funcionamiento de la protectora: ocupación, tareas, incidencias, adopciones y estancias.

### Funcionalidades

- Consultar estadísticas generales de la protectora.
- Filtrar por fechas, especie, zona y estado.
- Representar los datos con gráficos visuales.

### Preguntas abiertas

- ¿Los gráficos son obligatorios para la primera evaluación o un extra valorado?
- ¿Los informes son sobre el estado actual, sobre un intervalo histórico, o ambos?

### Requisitos

- **RF-N7.1:** El sistema permitirá consultar las estadísticas generales de la protectora.
- **RF-N7.2:** El sistema permitirá filtrar los resultados por fechas, especie, zona o estado.
- **RF-N7.3:** El sistema representará los datos con gráficos visuales.

---

## N8 - Simulación de funcionamiento

### Problema

El administrador quiere comprobar cómo se comportaría la protectora ante una situación (ausencias, llegadas, incidencias) antes de que ocurra de verdad.

### Funcionalidades

- Definir un escenario de simulación (llegadas, incidencias, ausencias, ocupación).
- Calcular las consecuencias del escenario.
- Generar un informe con resultados y propuestas.

### Preguntas abiertas

- ¿La simulación opera sobre una copia de los datos o sobre los reales sin persistir cambios?
- ¿El informe de simulación se puede conservar o exportar?

(El diseño del algoritmo de simulación y sus criterios es decisión del equipo, justificada, no ambigüedad del enunciado.)

### Requisitos

- **RF-N8.1:** El sistema permitirá definir un escenario de simulación con sus factores.
- **RF-N8.2:** El sistema calculará las consecuencias del escenario sobre las tareas y las instalaciones.
- **RF-N8.3:** El sistema generará un informe con los resultados y las propuestas de actuación.

---

## N9 - Acceso y perfiles de usuario

### Problema

Cada perfil debe ver y hacer solo lo que le corresponde, y los usuarios necesitan entrar, salir y cuidar de su propio perfil.

### Funcionalidades

- Registro de adoptantes.
- Inicio y cierre de sesión con token.
- Modificar contraseña y fotografía del perfil.
- Control de acceso por rol (abilities).
- Gestión de usuarios y roles por parte del administrador.

### Preguntas abiertas

- ¿Los perfiles internos (personal, veterinario, administrador) se registran solos o solo el administrador los da de alta?
- ¿Al desactivar un usuario se revocan sus tokens activos?

### Requisitos

- **RF-N9.1:** El sistema permitirá el registro de adoptantes.
- **RF-N9.2:** El sistema permitirá iniciar y cerrar sesión emitiendo un token.
- **RF-N9.3:** El sistema permitirá modificar la contraseña y la fotografía del propio perfil.
- **RF-N9.4:** El sistema controlará el acceso a las funcionalidades según el rol del usuario.
- **RF-N9.5:** El sistema permitirá al administrador gestionar usuarios y roles.
