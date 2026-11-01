# Historias de usuario — Patas y Bigotes

# 1. Épica: Gestión de animales (N1)

## HU-01 — Dar de alta un animal

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Dar de alta un animal con su ficha completa

### Historia de usuario

Como personal de la protectora,
quiero dar de alta un animal nuevo con su ficha completa,
para tener un registro completo y actualizado de cada animal que llega.

### Criterios de aceptación

1. El usuario puede registrar un animal indicando, como mínimo, nombre, especie, raza o características físicas, fecha de nacimiento aproximada, sexo, tamaño, peso, fecha de entrada, motivo de entrada y estado actual.
2. La especie se elige entre las opciones definidas (perro, gato, conejo, ave u otras).
3. La fotografía del animal es opcional y puede adjuntarse al darlo de alta.
4. El animal registrado aparece en la lista de animales de la protectora.
5. La información registrada puede consultarse en la ficha del animal.

---

## HU-02 — Editar la ficha de un animal

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Editar la ficha de un animal

### Historia de usuario

Como personal de la protectora,
quiero editar la ficha de un animal,
para mantener al día datos como su peso, su estado o las observaciones.

### Criterios de aceptación

1. El usuario puede seleccionar un animal existente y editar su ficha.
2. El usuario puede modificar datos como peso, estado actual, carácter u observaciones del personal.
3. Los cambios realizados se conservan en la ficha del animal.
4. Un usuario sin permisos no puede modificar datos clínicos restringidos.

---

## HU-03 — Consultar fichas y listar animales

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Consultar fichas y listar animales

### Historia de usuario

Como usuario de la protectora,
quiero listar los animales y filtrarlos por especie, estado o zona,
para encontrar rápidamente el animal que busco.

### Criterios de aceptación

1. El usuario puede ver la lista de animales de la protectora.
2. El usuario puede filtrar la lista por especie, estado actual o zona donde está alojado.
3. Puede combinar filtros y la lista se actualiza en consecuencia.
4. Los animales que no cumplen los filtros seleccionados no aparecen en la lista.

---

## HU-04 — Desactivar un animal

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Desactivar/eliminar un animal contemplando sus registros asociados

### Historia de usuario

Como administrador,
quiero desactivar un animal que ya no esté en la protectora (adoptado, fallecido) sin borrar sus registros,
para conservar su historial y sus adopciones asociadas.

### Criterios de aceptación

1. El administrador puede marcar un animal como inactivo.
2. El animal desactivado deja de aparecer en las listas de animales activos.
3. El historial del animal y sus registros asociados (clínicos, adopciones) se conservan.
4. El sistema impide eliminar físicamente un animal que tiene registros asociados.

---

## HU-05 — Registrar acontecimientos en el historial

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Registrar acontecimientos en el historial del animal

### Historia de usuario

Como personal de la protectora,
quiero registrar los acontecimientos que le ocurren a un animal (vacunaciones, desparasitaciones, revisiones, enfermedades, incidencias, solicitudes de adopción),
para mantener un historial cronológico completo de su estancia.

### Criterios de aceptación

1. El usuario puede registrar un acontecimiento indicando fecha, tipo de acontecimiento, descripción y quedando registrado el usuario responsable.
2. El tipo de acontecimiento se elige entre una lista definida (entrada, vacunación, desparasitación, revisión, enfermedad, incidencia, solicitud de adopción, adopción).
3. El acontecimiento registrado aparece en el historial del animal.
4. Los acontecimientos se muestran en orden cronológico.

---

## HU-06 — Consultar el historial del animal

Épica: Gestión de animales
Necesidad: N1 - Gestión de animales
Funcionalidad: Consultar el historial completo filtrado por tipo y fechas

### Historia de usuario

Como personal o veterinario,
quiero consultar el historial de un animal filtrándolo por tipo de acontecimiento o intervalo de fechas,
para ver un periodo concreto sin tener que recorrer todo el historial.

### Criterios de aceptación

1. El usuario puede ver el historial completo de un animal.
2. El usuario puede filtrar los acontecimientos por su tipo.
3. El usuario puede filtrar los acontecimientos por intervalo de fechas.
4. Si ningún acontecimiento cumple el filtro, la aplicación indica que no hay resultados para ese filtro.

---

# 2. Épica: Instalaciones y jaulas (N2)

## HU-07 — Crear instalaciones

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Crear instalaciones y habitáculos

### Historia de usuario

Como administrador,
quiero crear instalaciones o jaulas indicando su identificador, su zona y su capacidad máxima,
para organizar el espacio de la protectora.

### Criterios de aceptación

1. El administrador puede crear una instalación indicando, como mínimo, identificador, zona (perros, gatos, enfermería, cuarentena, animales pequeños) y capacidad máxima.
2. La instalación creada aparece en la lista de instalaciones.
3. La nueva instalación parte con estado "libre" y sin animales alojados.

---

## HU-08 — Editar o desactivar instalaciones

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Editar y desactivar instalaciones

### Historia de usuario

Como administrador,
quiero editar o desactivar instalaciones,
para adaptar el espacio a las necesidades de la protectora.

### Criterios de aceptación

1. El administrador puede modificar los datos de una instalación (capacidad, estados, observaciones, fechas de limpieza).
2. El administrador puede desactivar una instalación que ya no se use.
3. No se puede desactivar una instalación que tiene animales alojados sin antes trasladarlos.
4. La instalación desactivada deja de aparecer como disponible para asignaciones.

---

## HU-09 — Asignar animales a un habitáculo

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Asignar animales a un habitáculo

### Historia de usuario

Como personal o administrador,
quiero asignar un animal a una jaula,
para saber en todo momento dónde está cada animal.

### Criterios de aceptación

1. El usuario puede seleccionar un animal y una instalación para asignarlo.
2. La asignación queda registrada y es visible en la ficha del animal y en la instalación.
3. Un animal ya alojado no puede asignarse a otra instalación sin antes retirarse de la actual.
4. La aplicación solo ofrece instalaciones con capacidad libre.

---

## HU-10 — Impedir superar la capacidad

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Impedir superar la capacidad y alojamientos incompatibles

### Historia de usuario

Como usuario,
quiero que el sistema impida asignar más animales de los que cabe en una jaula,
para garantizar el bienestar de los animales.

### Criterios de aceptación

1. Si el usuario intenta asignar un animal a una jaula llena, el sistema impide la asignación.
2. La aplicación muestra un mensaje claro indicando que la jaula no tiene capacidad.
3. La ocupación de la jaula se actualiza tras cada asignación o retirada.
4. Ninguna jaula queda con más animales de su capacidad máxima.

---

## HU-11 — Impedir alojamientos incompatibles

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Impedir superar la capacidad y alojamientos incompatibles

### Historia de usuario

Como usuario,
quiero que el sistema impida alojamientos incompatibles (por ejemplo, un animal en tratamiento con sanos, o animales con incompatibilidades conocidas),
para evitar riesgos sanitarios o incidencias.

### Criterios de aceptación

1. El sistema impide colocar un animal en una instalación donde las reglas definen que es incompatible.
2. Al intentar un alojamiento incompatible, la aplicación indica la razón del bloqueo.
3. Los alojamientos compatibles se permiten sin restricciones.
4. Las reglas que determinan la incompatibilidad están documentadas.

---

## HU-12 — Consultar el plano de instalaciones

Épica: Instalaciones y jaulas
Necesidad: N2 - Gestión de instalaciones y jaulas
Funcionalidad: Consultar el plano/vista general con estado en tiempo real

### Historia de usuario

Como personal o administrador,
quiero ver el plano de las instalaciones con el estado visual de cada jaula (ocupada, libre, pendiente de limpieza, en mantenimiento, reservada para aislamiento),
para saber de un vistazo la situación actual.

### Criterios de aceptación

1. El usuario puede ver el plano de las instalaciones agrupadas por zonas.
2. Cada jaula muestra un indicador visual de su estado actual.
3. Se pueden distinguir los estados: ocupada, libre, pendiente de limpieza, en mantenimiento y reservada para aislamiento.
4. El plano se actualiza en tiempo real cuando ocurre un cambio (asignación, limpieza, incidencia) sin recargar la página.

---

# 3. Épica: Personal y veterinarios (N3)

## HU-13 — Registrar personal y veterinarios

Épica: Personal y veterinarios
Necesidad: N3 - Gestión de personal y veterinarios
Funcionalidad: Registrar personal y veterinarios

### Historia de usuario

Como administrador,
quiero registrar al personal y a los veterinarios con su nombre, datos de contacto, especialidad o puesto, disponibilidad y estado,
para gestionar al equipo que trabaja con los animales.

### Criterios de aceptación

1. El administrador puede registrar un trabajador indicando nombre, contacto, puesto o especialidad y disponibilidad.
2. El sistema distingue entre personal de la protectora y veterinarios.
3. Para los veterinarios se puede registrar su especialidad.
4. El trabajador registrado aparece en la lista del equipo.

---

## HU-14 — Editar o desactivar trabajadores

Épica: Personal y veterinarios
Necesidad: N3 - Gestión de personal y veterinarios
Funcionalidad: Editar, consultar y desactivar trabajadores

### Historia de usuario

Como administrador,
quiero editar o desactivar trabajadores,
para mantener al día la plantilla.

### Criterios de aceptación

1. El administrador puede modificar los datos de un trabajador (contacto, especialidad, estado).
2. El administrador puede desactivar a un trabajador que ya no trabaja en la protectora.
3. El trabajador desactivado no aparece en la lista de activos.
4. No es posible asignar tareas nuevas a un trabajador desactivado.

---

## HU-15 — Gestionar disponibilidad y turnos

Épica: Personal y veterinarios
Necesidad: N3 - Gestión de personal y veterinarios
Funcionalidad: Gestionar disponibilidad y turnos

### Historia de usuario

Como administrador,
quiero gestionar la disponibilidad y los turnos del personal,
para saber quién está de servicio en cada momento y a quién puedo asignar trabajo.

### Criterios de aceptación

1. El administrador puede indicar la disponibilidad de cada trabajador por periodos.
2. La aplicación muestra qué trabajadores están disponibles en una fecha concreta.
3. Se pueden identificar turnos solapados entre trabajadores.
4. Solo se pueden asignar tareas a trabajadores con disponibilidad.

---

## HU-16 — Vincular veterinarios con animales

Épica: Personal y veterinarios
Necesidad: N3 - Gestión de personal y veterinarios
Funcionalidad: Vincular veterinarios con los animales que atienden

### Historia de usuario

Como administrador,
quiero vincular a un veterinario con los animales que atiende,
para saber quién es responsable de cada caso.

### Criterios de aceptación

1. El administrador puede vincular uno o más veterinarios con un animal.
2. El veterinario solo ve en su área los animales vinculados con él.
3. El vínculo se puede retirar cuando el veterinario deja de atender al animal.
4. Un animal sin veterinario vinculado sigue siendo visible para el personal.

---

# 4. Épica: Limpieza y mantenimiento (N4)

## HU-17 — Crear una tarea manualmente

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Crear tareas de limpieza y mantenimiento manualmente

### Historia de usuario

Como personal o administrador,
quiero crear una tarea de limpieza, desinfección o mantenimiento para una instalación indicando tipo, fecha y hora previstas, duración estimada, prioridad y trabajador asignado,
para planificar el trabajo en las instalaciones.

### Criterios de aceptación

1. El usuario puede crear una tarea indicando, como mínimo, tipo, instalación afectada, fecha y hora previstas, duración estimada, prioridad y trabajador asignado.
2. La tarea creada aparece en la lista de tareas con estado "pendiente".
3. La tarea puede asignarse a uno o varios trabajadores.

---

## HU-18 — Generar tareas periódicas automáticamente

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Generar tareas automáticamente por reglas

### Historia de usuario

Como usuario,
quiero que el sistema genere una tarea de limpieza automáticamente cuando se cumpla el intervalo desde la última limpieza de una instalación,
para no tener que acordarme yo de cuándo toca limpiar cada jaula.

### Criterios de aceptación

1. Cada instalación puede tener un intervalo de limpieza configurado.
2. Al cumplirse el intervalo desde la última limpieza, el sistema genera una tarea de limpieza para esa instalación.
3. El sistema no genera tareas duplicadas si ya existe una pendiente para la misma instalación y tipo.
4. Las reglas de generación automática están documentadas.

---

## HU-19 — Generar tareas extraordinarias

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Generar tareas automáticamente por reglas

### Historia de usuario

Como usuario,
quiero que el sistema genere una tarea extraordinaria cuando un animal abandona una instalación o cuando se registra una incidencia,
para desinfectar o revisar a tiempo.

### Criterios de aceptación

1. Cuando un animal es retirado de una instalación, el sistema genera una tarea extraordinaria para esa instalación.
2. Cuando el personal registra una incidencia, el sistema genera una tarea extraordinaria.
3. Las tareas extraordinarias se crean con prioridad superior a las periódicas.
4. La tarea generada puede asignarse a un trabajador.

---

## HU-20 — Asignar tareas a trabajadores

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Asignar tareas a uno o varios trabajadores

### Historia de usuario

Como administrador,
quiero asignar una tarea a uno o varios trabajadores,
para repartir el trabajo según la disponibilidad del equipo.

### Criterios de aceptación

1. El administrador puede asignar una tarea a un trabajador.
2. La tarea puede asignarse a varios trabajadores cuando el trabajo lo requiera.
3. El trabajador asignado ve la tarea en su lista de tareas.
4. La asignación puede cambiarse antes de que la tarea comience.

---

## HU-21 — Consultar mis tareas

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Cambiar el estado de las tareas en tiempo real

### Historia de usuario

Como trabajador,
quiero ver las tareas asignadas a mí ordenadas o filtradas por prioridad, fecha, zona o estado,
para organizar mi día y saber qué hacer primero.

### Criterios de aceptación

1. El trabajador ve la lista de tareas asignadas a él.
2. Puede filtrar por estado (pendiente, en progreso, finalizada, cancelada).
3. Puede filtrar por prioridad, fecha o zona de la instalación.
4. Cada tarea muestra su estado y su prioridad actual.

---

## HU-22 — Iniciar y finalizar tareas

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Cambiar el estado de las tareas en tiempo real

### Historia de usuario

Como trabajador,
quiero marcar una tarea como iniciada y, al terminar, como finalizada indicando la hora real y las observaciones,
para dejar constancia del trabajo realizado.

### Criterios de aceptación

1. Cuando el trabajador inicia una tarea, esta pasa a "en progreso".
2. Al finalizarla puede registrar observaciones y queda "finalizada" con su fecha y hora reales.
3. El cambio de estado es visible en tiempo real para los demás usuarios.
4. La tarea finalizada conserva quién la realizó y cuándo.

---

## HU-23 — Priorizar tareas con el algoritmo

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Priorizar tareas mediante un algoritmo

### Historia de usuario

Como administrador,
quiero que el sistema proponga el orden de las tareas mediante un algoritmo que considere el riesgo sanitario, el tiempo desde la última limpieza, el tipo de animal alojado, la presencia de animales enfermos, la urgencia de la incidencia y la disponibilidad del personal,
para saber qué hay que hacer primero cuando hay muchas tareas pendientes.

### Criterios de aceptación

1. Cada tarea pendiente muestra una prioridad calculada.
2. El sistema propone un orden de ejecución para las tareas pendientes.
3. Los criterios y pesos del algoritmo están documentados y justificados.
4. El administrador puede forzar un orden diferente si lo considera necesario.

---

## HU-24 — Consultar el historial de limpieza

Épica: Limpieza y mantenimiento
Necesidad: N4 - Limpieza y mantenimiento
Funcionalidad: Consultar el historial de limpieza de cada instalación

### Historia de usuario

Como personal o administrador,
quiero consultar el historial de limpieza y mantenimiento de cada instalación,
para comprobar cómo se está cuidando.

### Criterios de aceptación

1. El usuario puede ver las tareas finalizadas de una instalación.
2. El historial se muestra en orden cronológico con trabajador, fecha y tipo de tarea.
3. La instalación muestra la fecha de la última limpieza y la próxima prevista.

---

# 5. Épica: Proceso de adopción (N5)

## HU-25 — Completar el perfil de hogar

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Registro de adoptantes con perfil de hogar

### Historia de usuario

Como adoptante,
quiero completar mi perfil con las características de mi hogar y mis preferencias (tipo y superficie de vivienda, jardín, niños, otros animales, experiencia, tiempo disponible, nivel de actividad),
para recibir recomendaciones de animales que encajen con mi situación.

### Criterios de aceptación

1. El adoptante puede completar su perfil con las características de su hogar.
2. Puede indicar su experiencia con mascotas y el tiempo que puede dedicar a los cuidados.
3. El perfil puede completarse en el registro o posteriormente.
4. El perfil guardado se utiliza para calcular las recomendaciones.

---

## HU-26 — Modificar mis preferencias

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Editar las preferencias del perfil

### Historia de usuario

Como adoptante,
quiero modificar mis preferencias en cualquier momento,
para que las recomendaciones se adapten a mi situación actual.

### Criterios de aceptación

1. El adoptante puede modificar los datos de su perfil.
2. Los cambios se conservan y persisten en el tiempo.
3. Las nuevas recomendaciones reflejan las preferencias modificadas.

---

## HU-27 — Ver recomendaciones por compatibilidad

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Calcular la compatibilidad animal-adoptante y mostrar recomendaciones con su grado y motivos

### Historia de usuario

Como adoptante,
quiero ver una lista de los animales disponibles para adopción ordenada por su compatibilidad con mi perfil,
para encontrar la mascota que mejor se adapta a mi hogar y mi estilo de vida.

### Criterios de aceptación

1. La aplicación muestra únicamente animales cuyo estado sea "disponible para adopción".
2. Cada animal muestra su grado de compatibilidad.
3. Cada recomendación muestra los motivos principales que justifican su puntuación.
4. La lista está ordenada de mayor a menor compatibilidad.

---

## HU-28 — Excluir animales que no puedo atender

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Calcular la compatibilidad animal-adoptante y mostrar recomendaciones con su grado y motivos

### Historia de usuario

Como adoptante,
quiero que el sistema no me recomiende animales cuyas necesidades no puedo cubrir (incompatibilidades importantes),
para evitar adopciones que terminen mal para el animal.

### Criterios de aceptación

1. Un animal que necesita un entorno o cuidados que el usuario no puede ofrecer no aparece en las recomendaciones, aunque su puntuación en otros factores sea alta.
2. Las incompatibilidades importantes que provocan la exclusión están documentadas.
3. La exclusión de un animal no impide el resto de la lista de recomendaciones.

---

## HU-29 — Iniciar una solicitud de adopción

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Iniciar una solicitud de adopción desde la ficha

### Historia de usuario

Como adoptante,
quiero iniciar una solicitud de adopción desde la ficha de un animal,
para empezar el proceso.

### Criterios de aceptación

1. Desde la ficha de un animal disponible o recomendado, el usuario puede iniciar una solicitud de adopción.
2. La solicitud se crea en estado "pendiente de revisión".
3. El mismo adoptante no puede tener dos solicitudes activas para el mismo animal.
4. La solicitud aparece en la lista de solicitudes de la protectora.

---

## HU-30 — Revisar las solicitudes

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Gestionar los estados de la solicitud

### Historia de usuario

Como personal de la protectora,
quiero revisar las solicitudes recibidas, consultar el perfil del adoptante, registrar observaciones y cambiar su estado,
para gestionar el proceso de adopción.

### Criterios de aceptación

1. El personal autorizado puede ver las solicitudes con su estado actual.
2. Puede consultar el perfil del adoptante desde la solicitud.
3. Puede registrar observaciones con su fecha y el usuario responsable.
4. Puede cambiar el estado de la solicitud siguiendo el flujo definido (pendiente de revisión, en estudio, entrevista pendiente, aprobada, rechazada, cancelada, adopción formalizada).

---

## HU-31 — Consultar el estado de mis solicitudes

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Gestionar los estados de la solicitud

### Historia de usuario

Como adoptante,
quiero consultar el estado de mis solicitudes de adopción,
para saber en qué punto está el proceso.

### Criterios de aceptación

1. El adoptante puede ver las solicitudes que ha iniciado.
2. Cada solicitud muestra su estado actual.
3. Cuando el personal cambia el estado, el adoptante lo ve actualizado.
4. El adoptante puede cancelar su solicitud mientras no esté aprobada.

---

## HU-32 — Formalizar la adopción

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Formalizar la adopción evitando duplicados

### Historia de usuario

Como personal de la protectora,
quiero formalizar una adopción aprobada,
para registrarla y dejar de contar al animal como disponible.

### Criterios de aceptación

1. Desde una solicitud aprobada, el personal puede formalizar la adopción.
2. Al formalizarla, el estado del animal pasa a "adoptado".
3. El animal adoptado deja de aparecer en la lista de disponibles y en las recomendaciones.
4. Se conservan los datos del proceso (fecha, adoptante) y el historial del animal.

---

## HU-33 — Evitar doble adopción simultánea

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Formalizar la adopción evitando duplicados

### Historia de usuario

Como usuario,
quiero que no dos personas puedan formalizar a la vez la adopción del mismo animal,
para evitar que un animal quede "adoptado" dos veces.

### Criterios de aceptación

1. Si dos usuarios intentan formalizar la adopción del mismo animal a la vez, solo una de las operaciones tiene éxito.
2. La otra operación recibe un error indicando que el animal ya no está disponible.
3. El animal queda en un único estado coherente tras el conflicto.

---

## HU-34 — Registrar seguimientos posteriores

Épica: Proceso de adopción
Necesidad: N5 - Proceso de adopción
Funcionalidad: Registrar seguimientos posteriores a la adopción

### Historia de usuario

Como personal o veterinario,
quiero registrar seguimientos posteriores a la adopción,
para comprobar cómo se adapta el animal a su nuevo hogar.

### Criterios de aceptación

1. El usuario puede registrar un seguimiento para un animal adoptado.
2. Cada seguimiento registra fecha, descripción y usuario responsable.
3. El seguimiento aparece en el historial del animal.

---

# 6. Épica: Chat y consultas a distancia (N6)

## HU-35 — Iniciar una conversación con un veterinario

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Iniciar conversaciones entre personal y veterinarios

### Historia de usuario

Como trabajador de la protectora,
quiero iniciar una conversación con un veterinario,
para consultarle sobre un animal de mi cuidado.

### Criterios de aceptación

1. El trabajador puede iniciar una nueva conversación seleccionando al veterinario.
2. La conversación queda identificada con sus participantes.
3. La conversación aparece en las listas de ambos participantes.

---

## HU-36 — Enviar y recibir mensajes

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Enviar y recibir mensajes (texto y adjuntos)

### Historia de usuario

Como usuario,
quiero enviar y recibir mensajes con su emisor y su fecha y hora,
para tener un registro claro de cada conversación.

### Criterios de aceptación

1. El usuario puede enviar un mensaje de texto a una conversación en la que participa.
2. Cada mensaje muestra quién lo envió y cuándo.
3. El destinatario recibe el mensaje en la conversación.
4. El historial de la conversación se conserva y es consultable.

---

## HU-37 — Mensajería en tiempo real

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Actualización en tiempo real mediante WebSockets

### Historia de usuario

Como usuario,
quiero que los mensajes aparezcan en tiempo real sin recargar la página,
para mantener el hilo de la conversación sin interrupciones.

### Criterios de aceptación

1. Cuando un usuario envía un mensaje, aparece en la pantalla del destinatario sin recargar la página.
2. La comunicación en tiempo real funciona entre dos usuarios con perfiles distintos.
3. Si la conexión se interrumpe, la aplicación recupera los mensajes pendientes al reconectar.

---

## HU-38 — Indicadores de leídos y notificaciones

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Notificaciones de mensajes nuevos e indicador de leídos

### Historia de usuario

Como usuario,
quiero saber qué mensajes no he leído y recibir una notificación cuando llega uno nuevo,
para no perderme nada.

### Criterios de aceptación

1. La aplicación indica qué conversaciones o mensajes están sin leer.
2. El usuario recibe una notificación al llegar un mensaje nuevo.
3. Al leer un mensaje, se marca como leído.

---

## HU-39 — Adjuntar fotografías o documentos

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Enviar y recibir mensajes (texto y adjuntos)

### Historia de usuario

Como usuario,
quiero adjuntar fotografías o documentos a un mensaje,
para mostrar la situación del animal o de la instalación.

### Criterios de aceptación

1. El usuario puede adjuntar un archivo a un mensaje.
2. El destinatario puede ver o descargar el adjunto.
3. El adjunto queda asociado al mensaje y a su emisor.

---

## HU-40 — Control de acceso a conversaciones

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Control de acceso a las conversaciones por perfil

### Historia de usuario

Como usuario,
quiero acceder únicamente a las conversaciones en las que participo,
para proteger la privacidad de los equipos de la protectora.

### Criterios de aceptación

1. El usuario solo puede ver las conversaciones de las que es participante.
2. La aplicación deniega el acceso a una conversación de la que el usuario no forma parte.
3. El control de acceso se aplica a todos los perfiles de usuario.

---

## HU-41 — Crear una consulta veterinaria a distancia

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Gestionar consultas veterinarias a distancia con estado

### Historia de usuario

Como trabajador de la protectora,
quiero crear una consulta veterinaria vinculada a un animal, describiendo la situación y adjuntando fotografías o documentación,
para obtener el criterio de un veterinario que no puede desplazarse.

### Criterios de aceptación

1. El trabajador puede crear una consulta vinculada a un animal concreto.
2. La consulta incluye la descripción de la situación y, opcionalmente, adjuntos.
3. La consulta se crea en estado "abierta".
4. La consulta es visible para el veterinario seleccionado.

---

## HU-42 — Responder una consulta veterinaria

Épica: Chat y consultas a distancia
Necesidad: N6 - Comunicación en tiempo real (chat)
Funcionalidad: Gestionar consultas veterinarias a distancia con estado

### Historia de usuario

Como veterinario,
quiero responder a una consulta a distancia, solicitar información adicional y dejar recomendaciones,
para orientar a la protectora sin desplazarme.

### Criterios de aceptación

1. El veterinario puede ver las consultas dirigidas a él.
2. Puede cambiar el estado de la consulta (abierta, en revisión, respondida, cerrada).
3. Puede dejar recomendaciones que quedan vinculadas al animal y a la consulta.
4. Desde la consulta puede acceder directamente a la ficha del animal.

---

# 7. Épica: Informes y estadísticas (N7)

## HU-43 — Consultar las estadísticas generales

Épica: Informes y estadísticas
Necesidad: N7 - Informes y estadísticas
Funcionalidad: Consultar estadísticas generales de la protectora

### Historia de usuario

Como administrador,
quiero consultar las estadísticas generales de la protectora (animales acogidos, disponibles, adoptados en un periodo, ocupación de instalaciones, tareas pendientes y finalizadas, incidencias abiertas, revisiones pendientes, distribución de tareas entre el personal, solicitudes por estado y tiempo de estancia),
para conocer cómo funciona la protectora.

### Criterios de aceptación

1. El administrador puede ver una pantalla con las estadísticas generales de la protectora.
2. Las estadísticas mostradas corresponden a los datos actuales de la protectora.
3. La información cubre, como mínimo, animales, ocupación, tareas, incidencias, revisiones, solicitudes y tiempo de estancia.

---

## HU-44 — Filtrar los informes

Épica: Informes y estadísticas
Necesidad: N7 - Informes y estadísticas
Funcionalidad: Filtrar por fechas, especie, zona y estado

### Historia de usuario

Como administrador,
quiero filtrar los informes por fechas, especie, zona o estado,
para analizar periodos o grupos concretos.

### Criterios de aceptación

1. El administrador puede filtrar los resultados por intervalo de fechas.
2. Puede filtrar por especie, zona o estado según corresponda a cada estadística.
3. Los resultados mostrados corresponden a los filtros aplicados.

---

## HU-45 — Ver los datos en gráficos

Épica: Informes y estadísticas
Necesidad: N7 - Informes y estadísticas
Funcionalidad: Representar los datos con gráficos visuales

### Historia de usuario

Como administrador,
quiero que las estadísticas se representen en gráficos visuales,
para entender las tendencias de un vistazo.

### Criterios de aceptación

1. Al menos parte de las estadísticas se muestra en forma de gráfico (por ejemplo, adopciones por mes u ocupación por zona).
2. Los gráficos corresponden a los datos filtrados.
3. Los gráficos son legibles y tienen sus etiquetas y leyendas.

---

# 8. Épica: Simulación de funcionamiento (N8)

## HU-46 — Definir un escenario de simulación

Épica: Simulación de funcionamiento
Necesidad: N8 - Simulación de funcionamiento
Funcionalidad: Definir un escenario de simulación (llegadas, incidencias, ausencias, ocupación)

### Historia de usuario

Como administrador,
quiero definir un escenario de simulación (llegada de animales nuevos, aumento de ocupación, incidencia sanitaria, ausencia de trabajadores, acumulación de tareas, traslados, falta de instalaciones),
para comprobar cómo se comportaría la protectora en esa situación.

### Criterios de aceptación

1. El administrador puede crear un escenario indicando qué factores cambian.
2. Puede editar los parámetros del escenario antes de ejecutar la simulación.
3. La simulación no modifica los datos reales de la protectora.

---

## HU-47 — Calcular las consecuencias del escenario

Épica: Simulación de funcionamiento
Necesidad: N8 - Simulación de funcionamiento
Funcionalidad: Calcular las consecuencias del escenario

### Historia de usuario

Como administrador,
quiero que el sistema calcule las consecuencias del escenario (tareas que quedarían sin cubrir, instalaciones con mayor prioridad, necesidad de trasladar animales, redistribución del trabajo),
para anticipar los problemas antes de que ocurran.

### Criterios de aceptación

1. El sistema calcula el impacto del escenario sobre las tareas y las instalaciones.
2. Si se simula la ausencia de trabajadores, el sistema identifica las tareas que quedarían sin cubrir.
3. El algoritmo y los criterios utilizados están documentados y justificados.
4. La simulación no modifica los registros reales de la protectora.

---

## HU-48 — Recibir un informe con resultados y propuestas

Épica: Simulación de funcionamiento
Necesidad: N8 - Simulación de funcionamiento
Funcionalidad: Generar un informe con resultados y propuestas

### Historia de usuario

Como administrador,
quiero recibir un informe con los resultados de la simulación y las propuestas (nueva distribución del trabajo, instalaciones a priorizar, traslados necesarios),
para decidir cómo responder en la realidad.

### Criterios de aceptación

1. La simulación termina con un informe legible de los resultados.
2. El informe incluye propuestas concretas de actuación.
3. El administrador puede descartar la simulación sin aplicar nada a los datos reales.

---

# 9. Épica: Acceso y perfiles de usuario (N9)

## HU-49 — Registrarme como adoptante

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Registro de adoptantes

### Historia de usuario

Como adoptante,
quiero registrarme en la aplicación con mi email y contraseña,
para poder consultar los animales disponibles y solicitar adopciones.

### Criterios de aceptación

1. Un usuario externo puede registrarse indicando su email y una contraseña.
2. El email debe ser único: no se acepta un registro duplicado.
3. Tras registrarse, el usuario puede iniciar sesión.
4. El nuevo usuario se crea con el perfil de adoptante.

---

## HU-50 — Iniciar sesión con token

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Inicio y cierre de sesión con token

### Historia de usuario

Como usuario,
quiero iniciar sesión con mis credenciales y recibir un token,
para acceder a la aplicación de forma segura.

### Criterios de aceptación

1. El usuario puede iniciar sesión con su email y contraseña.
2. Si las credenciales son correctas, la aplicación emite un token para autenticar las peticiones.
3. La aplicación rechaza las credenciales inválidas con un mensaje claro.
4. El usuario accede a la aplicación con los permisos de su perfil.

---

## HU-51 — Cerrar sesión

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Inicio y cierre de sesión con token

### Historia de usuario

Como usuario,
quiero cerrar mi sesión,
para proteger mis datos.

### Criterios de aceptación

1. El usuario puede cerrar sesión desde la aplicación.
2. Tras cerrar sesión, el token deja de ser válido.
3. Las rutas protegidas dejan de ser accesibles tras cerrar sesión.

---

## HU-52 — Cambiar mi contraseña y mi fotografía

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Modificar contraseña y fotografía del perfil

### Historia de usuario

Como usuario,
quiero cambiar mi contraseña y mi fotografía de perfil,
para mantener mi perfil actualizado.

### Criterios de aceptación

1. El usuario puede cambiar su contraseña indicando la actual.
2. La nueva contraseña sirve para las siguientes sesiones.
3. El usuario puede subir una nueva fotografía para su perfil.
4. El cambio es visible en su perfil.

---

## HU-53 — Gestionar usuarios y roles

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Gestión de usuarios y roles por parte del administrador

### Historia de usuario

Como administrador,
quiero dar de alta, editar y desactivar usuarios, y asignarles un rol,
para controlar quién accede a la aplicación y qué puede hacer.

### Criterios de aceptación

1. El administrador puede registrar un usuario indicando email, contraseña y rol (administrador, personal, veterinario, adoptante).
2. Puede editar los datos de un usuario existente.
3. Puede desactivar a un usuario para que no pueda iniciar sesión.
4. El rol asignado determina los permisos del usuario en la aplicación.

---

## HU-54 — Control de acceso por perfil

Épica: Acceso y perfiles de usuario
Necesidad: N9 - Acceso y perfiles de usuario
Funcionalidad: Control de acceso por rol (abilities)

### Historia de usuario

Como usuario,
quiero que la aplicación solo me muestre y me permita las funcionalidades que corresponden a mi perfil,
para no acceder a datos ni acciones que no son mías.

### Criterios de aceptación

1. Cada perfil ve únicamente la navegación y las funcionalidades que le corresponden.
2. El acceso a una ruta sin permiso es denegado.
3. El personal no puede modificar datos clínicos restringidos.
4. El adoptante no puede acceder a datos de gestión de la protectora.

---

# Resumen

| Épica | Necesidad | Historias |
| --- | --- | --- |
| 1. Gestión de animales | N1 | HU-01 a HU-06 (6) |
| 2. Instalaciones y jaulas | N2 | HU-07 a HU-12 (6) |
| 3. Personal y veterinarios | N3 | HU-13 a HU-16 (4) |
| 4. Limpieza y mantenimiento | N4 | HU-17 a HU-24 (8) |
| 5. Proceso de adopción | N5 | HU-25 a HU-34 (10) |
| 6. Chat y consultas a distancia | N6 | HU-35 a HU-42 (8) |
| 7. Informes y estadísticas | N7 | HU-43 a HU-45 (3) |
| 8. Simulación de funcionamiento | N8 | HU-46 a HU-48 (3) |
| 9. Acceso y perfiles de usuario | N9 | HU-49 a HU-54 (6) |

**Total: 54 historias en 9 épicas.**
