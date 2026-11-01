A partir exclusivamente de las funcionalidades validadas de nuestro proyecto Patas y Bigotes:

N1 - Gestión de animales

Dar de alta un animal con su ficha completa.

Editar la ficha de un animal.

Consultar fichas y listar animales.

Desactivar/eliminar un animal contemplando sus registros asociados.

Registrar acontecimientos en el historial del animal.

Consultar el historial completo filtrado por tipo y fechas.

N2 - Gestión de instalaciones y jaulas

Crear instalaciones y habitáculos.

Editar y desactivar instalaciones.

Asignar animales a un habitáculo.

Impedir superar la capacidad y alojamientos incompatibles.

Consultar el plano/vista general con estado en tiempo real.

N3 - Gestión de personal y veterinarios

Registrar personal y veterinarios.

Editar, consultar y desactivar trabajadores.

Gestionar disponibilidad y turnos.

Vincular veterinarios con los animales que atienden.

N4 - Limpieza y mantenimiento

Crear tareas de limpieza y mantenimiento manualmente.

Generar tareas automáticamente por reglas.

Asignar tareas a uno o varios trabajadores.

Cambiar el estado de las tareas en tiempo real.

Priorizar tareas mediante un algoritmo.

Consultar el historial de limpieza de cada instalación.

N5 - Proceso de adopción

Registro de adoptantes con perfil de hogar.

Editar las preferencias del perfil.

Calcular la compatibilidad animal-adoptante.

Mostrar recomendaciones con su grado y motivos.

Iniciar una solicitud de adopción desde la ficha.

Gestionar los estados de la solicitud.

Formalizar la adopción evitando duplicados.

Registrar seguimientos posteriores a la adopción.

N6 - Comunicación en tiempo real (chat)

Iniciar conversaciones entre personal y veterinarios.

Enviar y recibir mensajes (texto y adjuntos).

Actualización en tiempo real mediante WebSockets.

Notificaciones de mensajes nuevos e indicador de leídos.

Control de acceso a las conversaciones por perfil.

Gestionar consultas veterinarias a distancia con estado.

N7 - Informes y estadísticas

Consultar estadísticas generales de la protectora.

Filtrar por fechas, especie, zona y estado.

Representar los datos con gráficos visuales.

N8 - Simulación de funcionamiento

Definir un escenario de simulación (llegadas, incidencias, ausencias, ocupación).

Calcular las consecuencias del escenario.

Generar un informe con resultados y propuestas.

N9 - Acceso y perfiles de usuario

Registro de adoptantes.

Inicio y cierre de sesión con token.

Modificar contraseña y fotografía del perfil.

Control de acceso por rol (abilities).

Gestión de usuarios y roles por parte del administrador.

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
