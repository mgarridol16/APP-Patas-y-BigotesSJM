# IA-Prompts

## Primer Prompt

```text
Hola, soy alumno de 2º DAW y he preparado el briefing de mi proyecto Patas y Bigotes, que es una aplicación web fullstack (backend Laravel + frontend JavaScript Vanilla con Vite) para gestionar una protectora de animales: animales con historial, instalaciones y jaulas, personal y veterinarios, limpieza y mantenimiento, adopciones con algoritmo de compatibilidad, chat en tiempo real, informes y simulaciones, con cuatro perfiles de usuario. Te agradecería que le echaras un vistazo y me digas:

- Si ves algo que no está bien explicado o que se entiende regular.
- Si falta algún objetivo, restricción o alguna duda importante que debería tener en cuenta antes de continuar.
- Si hay algún problema o riesgo que debería comentar con los profesores.

No hace falta que me des la solución, solo que me avises de cosas a mejorar o dudas que debería revisar.  
Gracias por tu ayuda.
```

## Segundo Prompt

```markdown
Actúa como analista de requisitos de una aplicación web llamada Patas y Bigotes.

Patas y Bigotes es una aplicación web fullstack (backend Laravel + frontend JavaScript Vanilla con Vite) para la gestión integral de una protectora de animales: animales con fichas e historiales, instalaciones y jaulas con ocupación en tiempo real, personal y veterinarios, limpieza y mantenimiento priorizado, adopciones con algoritmo de compatibilidad, chat en tiempo real, informes y simulaciones, con cuatro perfiles de usuario (administrador, personal, veterinarios y adoptantes).

Este es el briefing del proyecto:

# Briefing

| Apartado              | Pregunta que debemos responder         | Nuestra respuesta |
| --------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nombre del proyecto   | ¿Cómo denominamos la solución?         | **Patas y Bigotes**: aplicación web fullstack para la gestión integral de una protectora de animales |
| Contexto              | ¿En qué situación surge el proyecto?   | La protectora *Patas y Bigotes* está desbordada: gestiona animales, revisiones veterinarias, turnos y solicitudes de adopción con hojas de cálculo, documentos sueltos y mensajes que se pierden entre decenas de conversaciones |
| Problema/necesidad    | ¿Qué problema queremos solucionar?     | No hay un sistema central: historiales médicos incompletos, tareas de limpieza olvidadas, turnos solapados, instalaciones ocupadas sin control real y animales que llevan demasiado tiempo esperando una familia, con adopciones que se deciden por orden de llegada |
| Oportunidad           | ¿Qué oportunidad hemos detectado?      | Gestionar la protectora de forma integral, optimizar el cuidado de los animales, controlar ocupación y limpieza en tiempo real y ayudar a cada animal a encontrar el hogar que mejor se adapta a sus necesidades |
| Cliente/promotor      | ¿Quién solicita o impulsa el proyecto? | La protectora Patas y Bigotes (caso del desafío de Proyecto Intermodular). Supervisores/evaluadores: los profesores de DWS, DWEC y PI, que actúan como guía |
| Usuarios              | ¿Quién utilizará la aplicación?        | Cuatro perfiles: **administrador** (configura y supervisa todo), **personal de la protectora** (cuidado diario, tareas, incidencias), **veterinarios** (clínica, revisiones, consultas a distancia) y **adoptantes** (usuarios registrados externos) |
| Stakeholders          | ¿Quién puede verse afectado o influir? | La protectora, los animales acogidos, el equipo de desarrollo (SJM), los profesores de los tres módulos y, de forma indirecta, las familias que adopten |
| Objetivo general      | ¿Qué queremos conseguir?               | Desarrollar una aplicación web fullstack, funcional, bien diseñada y con lógica de negocio propia (algoritmos propios, no un mero guardar datos), que resuelva los problemas reales de una protectora |
| Objetivos específicos | ¿Qué resultados concretos buscamos?    | Que la app permita: gestionar animales con ficha e historial; controlar instalaciones, jaulas y ocupación en tiempo real; gestionar personal y veterinarios; planificar limpieza y mantenimiento priorizados; procesar adopciones con un algoritmo de compatibilidad justificado; comunicarse por chat en tiempo real; consultar informes y estadísticas; lanzar simulaciones de funcionamiento |
| Alcance               | ¿Qué incluye el proyecto?              | Aplicación fullstack: **backend** Laravel (API REST, Eloquent, Query Builder, autenticación con tokens Sanctum, permisos por roles, WebSockets, base de datos relacional con migraciones/seeders/factories, patrón de diseño, pruebas) y **frontend** JavaScript Vanilla con Vite (patrón módulo, providers HTTP, separación de la lógica de DOM, pruebas con Vitest). Cubre las 9 áreas de necesidad identificadas (animales, instalaciones, personal, limpieza, adopción, chat, informes, simulación y acceso/perfiles) |
| Fuera de alcance      | ¿Qué NO vamos a desarrollar?           | No hay app móvil nativa (web responsive); no hay pagos ni donaciones online; no hay email/SMS (la comunicación es el chat en la app); no hay geolocalización; no usamos datos de una protectora real, todo es ficticio de prueba; no hay gestión económica o de presupuesto; no pretendemos cubrir el 100% del enunciado si no da el tiempo, pero sí un MVP coherente y funcional |
| Entregables           | ¿Qué tendremos que entregar?           | Código fuente completo (backend y frontend en el repositorio); documentación técnica y funcional; este briefing; análisis de viabilidad; incertidumbres; análisis de necesidades; historias de usuario en GitHub; ramas asociadas a historias; tablero con el seguimiento; sprints desarrollados; pruebas (backend y Vitest); justificación de los algoritmos y del patrón de diseño |
| Restricciones         | ¿Qué condiciones nos limitan?          | Stack impuesto por los módulos: Laravel + Eloquent + Query Builder + Sanctum + abilities + WebSockets + migraciones/seeders/factories por un lado, y JS Vanilla + Vite + Vitest por otro; metodología Scrum exigida en Proyecto Intermodular; plazo de la primera evaluación; nivel de 2º DAW (no podemos asumir infraestructura empresarial) |
| Supuestos             | ¿Qué estamos dando por cierto?         | Existe una base de datos relacional disponible en local; los usuarios trabajan con navegadores modernos; la protectora y todos sus datos son ficticios (seed de prueba); el equipo de 3 puede dedicar horas reales de trabajo cada semana; las dudas las resolvemos con los profesores antes de bloquearnos |
| Recursos              | ¿Qué personas, tecnología y presupuesto tenemos? | Un equipo de 3 estudiantes de 2º DAW (SJM), ordenadores personales, conexión a internet, materiales del aula virtual y herramientas gratuitas (PHP/Laravel, npm/Vite, GitHub, base de datos local) |
| Plazo                 | ¿Cuándo debe estar terminado?          | La primera evaluación de Proyecto Intermodular (fecha concreta según nos marque el módulo) |
| Criterios de éxito    | ¿Cómo sabremos que el proyecto ha funcionado? | La app funciona de punta a punta con los 4 perfiles y sus permisos; la base de datos está normalizada con migraciones, seeders y factories; los algoritmos de compatibilidad, priorización y simulación están implementados y justificados por escrito; el chat actualiza en tiempo real vía WebSockets; los informes se filtran y se grafican; las pruebas de backend y frontend pasan |

Este es un resumen de los puntos clave del enunciado oficial (el completo está en `Protectora.md`):

- **Animales:** ficha con nombre, fotografía, especie (perro, gato, conejo, ave u otras), raza o características físicas, fecha de nacimiento aproximada y edad, sexo, tamaño, peso, fecha y motivo de entrada, estado actual (en acogida, en tratamiento, disponible para adopción, reservado, adoptado, etc.), carácter y comportamiento, compatibilidad con niños/otros animales/personas desconocidas, necesidades especiales y observaciones del personal. Alta, edición y consulta; la eliminación debe contemplar los registros asociados. Historial cronológico como conjunto de registros (fecha, tipo de acontecimiento, descripción y usuario responsable) filtrable por tipo o intervalo de fechas.
- **Instalaciones y jaulas:** zonas (perros, gatos, enfermería, cuarentena, animales pequeños) que contienen jaulas/habitáculos con identificador, capacidad máxima, animales alojados, estado de limpieza, estado de mantenimiento, observaciones, fecha de la última limpieza y fecha de la próxima limpieza prevista. Creación, modificación y desactivación. Impedir superar la capacidad máxima y alojamientos incompatibles. Plano o vista general con indicadores visuales actualizados en tiempo real (ocupado, libre, pendiente de limpieza, en mantenimiento, reservado para aislamiento).
- **Veterinarios y personal:** trabajadores con nombre, datos de contacto, especialidad o puesto, disponibilidad y estado. Los veterinarios tienen especialidad adicional y pueden estar vinculados a los animales que atienden.
- **Limpieza y mantenimiento:** tareas con tipo, instalación afectada, fecha y hora previstas, duración estimada, prioridad, trabajador(es) asignado(s), estado (pendiente, en progreso, finalizada, cancelada), observaciones y fecha/hora de finalización real. Generación manual o automática por reglas (se valora el algoritmo). Cambios de estado en tiempo real. Historial de limpieza por instalación. Algoritmo de priorización según riesgo sanitario, tiempo desde la última limpieza, tipo de animal, presencia de enfermos, urgencia de la incidencia y disponibilidad del personal (a elección del alumno, justificado).
- **Administrador:** usuarios y roles, animales e instalaciones, empleados y veterinarios, supervisión de tareas, historiales, solicitudes de adopción, estadísticas, incidencias y conversaciones (si sus permisos lo permiten), ocupación y simulaciones de funcionamiento (llegadas, ocupación, incidencias sanitarias, ausencias, acumulación de tareas, traslados, falta de instalaciones), con informe de resultados y propuestas.
- **Personal de la protectora:** tareas asignadas por prioridad/fecha/zona/estado, detalles de instalaciones, fichas de sus animales, observaciones, actualización de estado de tareas, incidencias, instrucciones de cuidado y comunicación con trabajadores y veterinarios. No puede modificar datos clínicos restringidos.
- **Veterinarios:** historiales clínicos, revisiones, diagnósticos y tratamientos, revisiones futuras, vacunaciones y desparasitaciones, observaciones clínicas (distintas de las generales), alertas de seguimiento, tareas veterinarias, comunicación con el personal y consultas a distancia (consulta vinculada a animal con descripción, adjuntos y estado: abierta, en revisión, respondida, cerrada; recomendaciones vinculadas al animal sin sustituir el registro clínico).
- **Adoptantes:** registro con perfil de hogar (tipo y superficie de vivienda, jardín/terraza, composición familiar, niños y rangos de edad, otros animales, experiencia, tiempo disponible, nivel de actividad, tamaño/especie/edad preferidos, necesidades especiales que puede atender). Modifican sus preferencias en cualquier momento.
- **Algoritmo de compatibilidad:** compara características del animal con el hogar y estilo de vida del adoptante (especie y tamaño, vivienda, jardín, tiempo, actividad, niños, otros animales, experiencia, necesidades médicas, carácter, nivel de atención, restricciones de convivencia). Sistema de puntuación/ponderación a justificar. Lista ordenada con grado de compatibilidad y motivos. Debe excluir incompatibilidades importantes aunque la puntuación sea alta. No es una aprobación automática. El sistema debe evitar que dos usuarios formalicen a la vez la adopción del mismo animal. Estados de la solicitud: pendiente de revisión, en estudio, entrevista pendiente, aprobada, rechazada, cancelada, adopción formalizada.
- **Gestión del proceso de adopción:** registrar, consultar, revisar, aprobar/rechazar, formalizar y consultar adopciones anteriores. Al formalizar, el animal deja de estar disponible, se conserva su historial y se pueden registrar seguimientos posteriores.
- **Chat:** mensajería entre personal y veterinarios con envío/recepción, identificación de emisor y destinatario, fecha y hora, indicadores de leídos/pendientes, notificaciones, control de acceso a conversaciones y actualización en tiempo real mediante WebSockets. Los mensajes pueden incluir texto y, opcionalmente, fotografías o documentos. Las conversaciones vinculadas a un animal permiten acceder a su ficha.
- **Informes y estadísticas:** animales acogidos, disponibles, adoptados en un periodo, ocupación, tareas pendientes/finalizadas, incidencias abiertas, revisiones pendientes, distribución de tareas entre el personal, solicitudes por estado, tiempo de estancia. Filtrables por fechas, especie, zona o estado. Se valoran gráficos.
- **Técnico:** backend Laravel con base de datos relacional normalizada, migraciones/seeders/factories, Eloquent y Query Builder, API REST, Sanctum, abilities, WebSockets, validación, patrón de diseño justificado y pruebas de integración. Frontend JS Vanilla con patrón módulo, Vite, providers HTTP, POO, DOM separado y Vitest.

Estas son las necesidades que hemos identificado:

N1 → Gestión de animales
N2 → Gestión de instalaciones y jaulas
N3 → Gestión de personal y veterinarios
N4 → Limpieza y mantenimiento
N5 → Proceso de adopción
N6 → Comunicación en tiempo real (chat)
N7 → Informes y estadísticas
N8 → Simulación de funcionamiento
N9 → Acceso y perfiles de usuario

N1
├── Dar de alta un animal con su ficha completa
├── Editar la ficha de un animal
├── Consultar fichas y listar animales
├── Desactivar/eliminar un animal respetando sus registros asociados
├── Registrar acontecimientos en el historial del animal
└── Consultar el historial completo filtrado por tipo y fechas

N2
├── Crear instalaciones y habitáculos
├── Editar y desactivar instalaciones
├── Asignar animales a un habitáculo
├── Impedir superar la capacidad y alojamientos incompatibles
└── Consultar el plano/vista general con estado en tiempo real

N3
├── Registrar personal y veterinarios
├── Editar, consultar y desactivar trabajadores
├── Gestionar disponibilidad y turnos
└── Vincular veterinarios con los animales que atienden

N4
├── Crear tareas de limpieza y mantenimiento manualmente
├── Generar tareas automáticamente por reglas
├── Asignar tareas a uno o varios trabajadores
├── Cambiar el estado de las tareas en tiempo real
├── Priorizar tareas mediante un algoritmo
└── Consultar el historial de limpieza de cada instalación

N5
├── Registro de adoptantes con perfil de hogar
├── Editar las preferencias del perfil
├── Calcular la compatibilidad animal-adoptante
├── Mostrar recomendaciones con su grado y motivos
├── Iniciar una solicitud de adopción desde la ficha
├── Gestionar los estados de la solicitud
├── Formalizar la adopción evitando duplicados
└── Registrar seguimientos posteriores a la adopción

N6
├── Iniciar conversaciones entre personal y veterinarios
├── Enviar y recibir mensajes (texto y adjuntos)
├── Actualización en tiempo real mediante WebSockets
├── Notificaciones de mensajes nuevos e indicador de leídos
├── Control de acceso a las conversaciones por perfil
└── Gestionar consultas veterinarias a distancia con estado

N7
├── Consultar estadísticas generales de la protectora
├── Filtrar por fechas, especie, zona y estado
└── Representar los datos con gráficos visuales

N8
├── Definir un escenario de simulación (llegadas, incidencias, ausencias, ocupación)
├── Calcular las consecuencias del escenario
└── Generar un informe con resultados y propuestas

N9
├── Registro de adoptantes
├── Inicio y cierre de sesión con token
├── Modificar contraseña y fotografía del perfil
├── Control de acceso por rol (abilities)
└── Gestión de usuarios y roles por parte del administrador

Ayúdanos a analizarlas.

Para cada necesidad:

1. Identifica qué problema del usuario intenta resolver.
2. Propón las funcionalidades que debería ofrecer la aplicación.
3. Identifica posibles usuarios implicados.
4. Detecta ambigüedades o información que falta.
5. Indica posibles requisitos funcionales.
6. Indica posibles requisitos no funcionales cuando sean relevantes.

No inventes información que no aparezca en el briefing o en el enunciado.
No decidas por nosotros.
Si una cuestión requiere información del cliente o del usuario, indícala como pregunta abierta.

Todavía NO redactes historias de usuario.

```

## Tercero Prompt

```markdown
Revisa nuestro análisis de requisitos para Patas y Bigotes.

Necesidades

N1 - Gestión de animales

- La protectora acumula animales con historiales incompletos y sin registro central.
- Funcionalidades: dar de alta un animal con su ficha completa; editar la ficha; consultar fichas y listar animales; desactivar/eliminar un animal contemplando sus registros asociados; registrar acontecimientos en el historial con fecha, tipo, descripción y usuario responsable; consultar el historial filtrado por tipo o intervalo de fechas.

N2 - Gestión de instalaciones y jaulas

- No hay control real de la ocupación de las zonas ni del estado de las jaulas.
- Funcionalidades: crear instalaciones (identificador, capacidad máxima, zona, estados, fechas de limpieza); editar y desactivar instalaciones; asignar animales a un habitáculo; impedir superar la capacidad máxima; impedir alojamientos incompatibles; plano o vista general con estado en tiempo real.

N3 - Gestión de personal y veterinarios

- Hay turnos solapados y sin control de disponibilidad.
- Funcionalidades: registrar personal y veterinarios (nombre, contacto, especialidad o puesto, disponibilidad, estado); editar, consultar y desactivar trabajadores; gestionar disponibilidad y turnos; vincular veterinarios con los animales que atienden.

N4 - Limpieza y mantenimiento

- Las tareas de limpieza se olvidan y no hay criterio de urgencia.
- Funcionalidades: crear tareas manualmente (tipo, instalación, fecha, duración, prioridad, trabajador(es), estado, observaciones); generar tareas automáticamente por reglas (intervalo desde la última limpieza; extraordinarias por salida de animal o incidencia); asignar tareas a uno o varios trabajadores; cambiar el estado en tiempo real; priorizar mediante un algoritmo (riesgo sanitario, tiempo desde la última limpieza, tipo de animal, enfermos, urgencia, disponibilidad); historial de limpieza por instalación.

N5 - Proceso de adopción

- Las adopciones se deciden por orden de llegada o por apariencia.
- Funcionalidades: registro de adoptantes con perfil de hogar; editar preferencias; calcular la compatibilidad animal-adoptante; mostrar recomendaciones ordenadas con grado y motivos, excluyendo incompatibilidades importantes; iniciar solicitud desde la ficha; gestionar estados de la solicitud con revisión, observaciones y consulta del perfil del adoptante; formalizar la adopción evitando duplicados; registrar seguimientos posteriores.

N6 - Comunicación en tiempo real (chat)

- Los mensajes se pierden entre conversaciones y el personal no puede consultar a los veterinarios externos.
- Funcionalidades: iniciar conversaciones entre personal y veterinarios; enviar y recibir mensajes con texto y adjuntos opcionales (emisor, destinatario, fecha y hora); tiempo real mediante WebSockets; indicadores de leídos y notificaciones; control de acceso por perfil; consultas veterinarias a distancia vinculadas a un animal con estado (abierta, en revisión, respondida, cerrada) y recomendaciones vinculadas al animal.

N7 - Informes y estadísticas

- El administrador no tiene visión general del funcionamiento.
- Funcionalidades: estadísticas generales (animales acogidos, disponibles, adoptados en periodo, ocupación, tareas pendientes/finalizadas, incidencias abiertas, revisiones pendientes, distribución de tareas, solicitudes por estado, tiempo de estancia); filtros por fechas, especie, zona o estado; gráficos visuales.

N8 - Simulación de funcionamiento

- El administrador quiere comprobar cómo reaccionaría la protectora antes de que ocurra un problema.
- Funcionalidades: definir un escenario (llegadas, ocupación, incidencia sanitaria, ausencias, acumulación de tareas, traslados, falta de instalaciones); calcular las consecuencias (tareas sin cubrir, instalaciones prioritarias, redistribución); informe con resultados y propuestas.

N9 - Acceso y perfiles de usuario

- Cada perfil debe ver y hacer solo lo que le corresponde.
- Funcionalidades: registro de adoptantes; inicio y cierre de sesión con token; modificar contraseña y fotografía del propio perfil; control de acceso por rol (abilities); gestión de usuarios y roles por el administrador.

### Análisis

Actúa como un analista de requisitos que debe encontrar problemas en la relación entre las necesidades y las funcionalidades.

Identifica:

- Necesidades que no tienen ninguna funcionalidad asociada.
- Funcionalidades que no parecen responder a ninguna necesidad.
- Funcionalidades demasiado grandes que podrían necesitar dividirse.
- Funcionalidades duplicadas o que se solapen entre sí.
- Funcionalidades ambiguas o que puedan interpretarse de varias formas.
- Información que deberíamos aclarar antes de continuar con los requisitos y el desarrollo.
- Posibles requisitos que hayamos olvidado, pero solo si se deducen claramente de la información proporcionada.

No añadas funcionalidades simplemente porque parezcan interesantes o porque sean habituales en aplicaciones similares.

Diferencia claramente entre:

1. Problemas que se deducen directamente de la información proporcionada.
2. Aspectos que necesitan aclaración.
3. Sugerencias o mejoras que no se deducen directamente de la información proporcionada.

No escribas historias de usuario ni soluciones técnicas. En esta revisión céntrate únicamente en comprobar si las necesidades y funcionalidades están bien relacionadas y si hay problemas o aspectos que debamos aclarar.
```

## Cuarto Prompt

```markdown
A partir exclusivamente de las funcionalidades validadas de nuestro proyecto Patas y Bigotes:

N1
├── Dar de alta un animal con su ficha completa
├── Editar la ficha de un animal
├── Consultar fichas y listar animales
├── Desactivar/eliminar un animal respetando sus registros asociados
├── Registrar acontecimientos en el historial del animal
└── Consultar el historial completo filtrado por tipo y fechas

N2
├── Crear instalaciones y habitáculos
├── Editar y desactivar instalaciones
├── Asignar animales a un habitáculo
├── Impedir superar la capacidad y alojamientos incompatibles
└── Consultar el plano/vista general con estado en tiempo real

N3
├── Registrar personal y veterinarios
├── Editar, consultar y desactivar trabajadores
├── Gestionar disponibilidad y turnos
└── Vincular veterinarios con los animales que atienden

N4
├── Crear tareas de limpieza y mantenimiento manualmente
├── Generar tareas automáticamente por reglas
├── Asignar tareas a uno o varios trabajadores
├── Cambiar el estado de las tareas en tiempo real
├── Priorizar tareas mediante un algoritmo
└── Consultar el historial de limpieza de cada instalación

N5
├── Registro de adoptantes con perfil de hogar
├── Editar las preferencias del perfil
├── Calcular la compatibilidad animal-adoptante
├── Mostrar recomendaciones con su grado y motivos
├── Iniciar una solicitud de adopción desde la ficha
├── Gestionar los estados de la solicitud
├── Formalizar la adopción evitando duplicados
└── Registrar seguimientos posteriores a la adopción

N6
├── Iniciar conversaciones entre personal y veterinarios
├── Enviar y recibir mensajes (texto y adjuntos)
├── Actualización en tiempo real mediante WebSockets
├── Notificaciones de mensajes nuevos e indicador de leídos
├── Control de acceso a las conversaciones por perfil
└── Gestionar consultas veterinarias a distancia con estado

N7
├── Consultar estadísticas generales de la protectora
├── Filtrar por fechas, especie, zona y estado
└── Representar los datos con gráficos visuales

N8
├── Definir un escenario de simulación (llegadas, incidencias, ausencias, ocupación)
├── Calcular las consecuencias del escenario
└── Generar un informe con resultados y propuestas

N9
├── Registro de adoptantes
├── Inicio y cierre de sesión con token
├── Modificar contraseña y fotografía del perfil
├── Control de acceso por rol (abilities)
└── Gestión de usuarios y roles por parte del administrador

Crea historias de usuario siguiendo esta estructura:

Como [tipo de usuario],
quiero [acción],
para [valor que obtengo].

Para cada historia:

Utiliza un lenguaje comprensible para el usuario.

Evita describir tecnología, código o implementación.

Asegúrate de que la historia aporta un valor claro al usuario.

Indica si consideras que la historia es demasiado grande y podría dividirse.

Propón entre 3 y 5 criterios de aceptación verificables.

Mantén la relación con la funcionalidad de origen e indica a qué necesidad y funcionalidad corresponde cada historia.

No conviertas preguntas abiertas en funcionalidades o historias de usuario.

No tomes decisiones sobre aspectos que todavía están pendientes de aclarar.

No inventes funcionalidades nuevas.

```
