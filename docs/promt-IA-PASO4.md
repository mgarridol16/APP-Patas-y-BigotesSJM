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
