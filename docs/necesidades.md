# Necesidades del proyecto

```text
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

```
