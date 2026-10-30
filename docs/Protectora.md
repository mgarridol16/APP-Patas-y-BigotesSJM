# 2.º C.F.G.S. DAW

# Desafío de desarrollo: Patas y Bigotes

## Primera evaluación

### Índice

- [Introducción](#introducción)  
- [1\. Requisitos generales](#1-requisitos-generales)  
  - [1.1. Gestión de animales](#11-gestión-de-animales)  
    - [Historial del animal](#historial-del-animal)  
  - [1.2. Gestión de instalaciones y jaulas](#12-gestión-de-instalaciones-y-jaulas)  
  - [1.3. Gestión de veterinarios y personal](#13-gestión-de-veterinarios-y-personal)  
  - [1.4. Gestión de limpieza y mantenimiento](#14-gestión-de-limpieza-y-mantenimiento)  
    - [Priorización de tareas](#priorización-de-tareas)  
- [2\. Usuarios y funcionalidades](#2-usuarios-y-funcionalidades)  
  - [2.1. Administrador](#21-administrador)  
    - [Simulación de funcionamiento de la protectora](#simulación-de-funcionamiento-de-la-protectora)  
  - [2.2. Personal de la protectora](#22-personal-de-la-protectora)  
  - [2.3. Veterinarios](#23-veterinarios)  
    - [Consultas veterinarias a distancia](#consultas-veterinarias-a-distancia)  
  - [2.4. Adoptantes y usuarios registrados](#24-adoptantes-y-usuarios-registrados)  
- [3\. Algoritmo de compatibilidad entre animales y adoptantes](#3-algoritmo-de-compatibilidad-entre-animales-y-adoptantes)  
  - [3.1. Factores de compatibilidad](#31-factores-de-compatibilidad)  
  - [3.2. Funcionamiento del algoritmo](#32-funcionamiento-del-algoritmo)  
  - [3.3. Resultado y solicitud de adopción](#33-resultado-y-solicitud-de-adopción)  
- [4\. Gestión del proceso de adopción](#4-gestión-del-proceso-de-adopción)  
- [5\. Sistema de comunicación mediante chat. Chat con veterinarios.](#5-sistema-de-comunicación-mediante-chat-chat-con-veterinarios)  
  - [Requisitos del chat](#requisitos-del-chat)  
- [6\. Informes y estadísticas](#6-informes-y-estadísticas)  
- [7\. Consideraciones técnicas y de desarrollo](#7-consideraciones-técnicas-y-de-desarrollo)  
- [8\. Planificación del proyecto](#8-planificación-del-proyecto)  
  - [Objetivo final](#objetivo-final)

### Introducción

La protectora de animales *Patas y Bigotes* está desbordada. Cada semana llegan nuevos perros, gatos y otros animales que necesitan atención, cuidados y, sobre todo, encontrar una familia que los quiera.

Hasta ahora, la protectora ha gestionado los animales, las revisiones veterinarias, los turnos del personal y las solicitudes de adopción mediante hojas de cálculo, documentos y mensajes que se pierden entre decenas de conversaciones.

La situación empieza a ser insostenible. Hay historiales médicos incompletos, tareas de limpieza que se olvidan, turnos que se solapan y animales que llevan demasiado tiempo esperando una familia.

Por suerte, han descubierto que cuentan con un grupo de desarrolladores capaces de solucionar el problema.

**Vuestra misión será desarrollar una aplicación web que permita gestionar la protectora de forma integral, optimizar el cuidado de los animales y ayudar a cada uno de ellos a encontrar el hogar que mejor se adapte a sus necesidades.**

Y recordad: no se trata únicamente de guardar datos en una base de datos. Queremos una aplicación funcional, bien diseñada y con lógica de negocio propia.

---

# 1\. Requisitos generales

La aplicación permitirá gestionar los animales acogidos en la protectora, las instalaciones, el personal, los veterinarios, las tareas de mantenimiento y limpieza, las solicitudes de adopción y la comunicación entre los distintos usuarios.

El sistema deberá contemplar diferentes tipos de usuarios, cada uno con sus propios permisos y funcionalidades.

Todos los usuarios podrán consultar y modificar determinados datos de su perfil, como la contraseña y la fotografía, dentro de los permisos que les correspondan.

## 1.1. Gestión de animales

Cada animal tendrá una ficha propia que permitirá consultar toda la información relevante sobre él.

Entre otros datos, se podrán almacenar:

- Nombre y fotografía.  
- Especie: perro, gato, conejo, ave u otras.  
- Raza o características físicas.  
- Fecha de nacimiento aproximada y edad.  
- Sexo y tamaño.  
- Peso.  
- Fecha de entrada en la protectora.  
- Motivo de entrada.  
- Estado actual: en acogida, en tratamiento, disponible para adopción, reservado, adoptado, etc.  
- Carácter y comportamiento.  
- Compatibilidad con niños, otros animales y personas desconocidas.  
- Necesidades especiales.  
- Observaciones del personal.

Los animales podrán darse de alta, editarse y consultarse. Su eliminación deberá contemplar la existencia de historiales médicos, adopciones y otros registros asociados.

### Historial del animal

Cada animal tendrá un historial cronológico en el que se registrarán los acontecimientos importantes de su estancia en la protectora.

Por ejemplo:

- Fecha de entrada y procedencia.  
- Vacunaciones y desparasitaciones.  
- Revisiones veterinarias.  
- Enfermedades.  
- Incidencias de comportamiento.  
- Solicitudes de adopción recibidas.  
- Fecha y datos de la adopción, si finalmente se produce.

Cada registro deberá indicar la fecha, el tipo de acontecimiento, la descripción y el usuario responsable de introducirlo.

El historial no será simplemente un campo de texto editable, sino un conjunto de registros relacionados con el animal.

Se deberá poder consultar el historial completo y filtrarlo por tipo de acontecimiento o intervalo de fechas.

## 1.2. Gestión de instalaciones y jaulas

La protectora dispone de diferentes zonas, como la zona de perros, la zona de gatos, la enfermería, la zona de cuarentena y las instalaciones de animales pequeños.

Estas zonas contendrán jaulas, habitáculos o espacios de alojamiento.

Cada instalación tendrá, como mínimo:

- Identificador.  
- Capacidad máxima.  
- Animales alojados.  
- Estado de limpieza.  
- Estado de mantenimiento.  
- Observaciones.  
- Fecha de la última limpieza.  
- Fecha de la próxima limpieza prevista.

Las instalaciones podrán crearse, modificarse y desactivarse.

El sistema deberá impedir que se supere la capacidad máxima de un habitáculo y deberá contemplar las restricciones necesarias para evitar alojamientos incompatibles.

También se deberá poder consultar un plano o vista general de las instalaciones, mostrando su estado mediante indicadores visuales. El estado se actualizará en tiempo real.

El usuario podrá identificar rápidamente qué habitáculos están ocupados, libres, pendientes de limpieza, en mantenimiento o reservados para animales que necesitan aislamiento.

## 1.3. Gestión de veterinarios y personal

La protectora cuenta con trabajadores encargados del cuidado diario de los animales y con veterinarios que realizan revisiones, tratamientos e intervenciones.

El sistema permitirá gestionar a los empleados y sus funciones.

De cada trabajador se almacenará la información necesaria para su gestión, incluyendo nombre, datos de contacto, especialidad o puesto, disponibilidad y estado.

Los veterinarios tendrán información adicional sobre su especialidad y podrán estar vinculados a los animales que atienden.

## 1.4. Gestión de limpieza y mantenimiento

Las instalaciones necesitan una limpieza periódica, además de actuaciones extraordinarias cuando se produce alguna incidencia.

El sistema deberá gestionar las tareas de limpieza, desinfección y mantenimiento.

Cada tarea incluirá:

- Tipo de tarea.  
- Instalación afectada.  
- Fecha y hora previstas.  
- Duración estimada.  
- Prioridad.  
- Trabajador asignado.  
- Estado: pendiente, en progreso, finalizada o cancelada.  
- Observaciones.  
- Fecha y hora de finalización real.

Las tareas podrán generarse manualmente o mediante reglas automáticas (se valorará el algoritmo elegido).

Por ejemplo, el sistema podrá generar una tarea de limpieza cuando se cumpla el intervalo establecido desde la última actuación. También podrá generar una tarea extraordinaria cuando un animal abandone una instalación o cuando se detecte una incidencia.

Las tareas podrán asignarse a un trabajador o a varios, según el tipo de trabajo.

Cuando un empleado comience una tarea, esta pasará a estar en progreso. Cuando la termine, registrará su finalización y las observaciones necesarias. Estos cambios de estado deberán poder observarse en tiempo real.

El sistema deberá mantener un registro de las tareas realizadas y permitir consultar el historial de limpieza de cada instalación.

### Priorización de tareas

No todas las tareas tendrán la misma importancia.

Se deberá diseñar un mecanismo que permita priorizar las tareas según diferentes factores, como:

- Riesgo sanitario.  
- Tiempo transcurrido desde la última limpieza.  
- Tipo de animal alojado.  
- Presencia de animales enfermos.  
- Urgencia de una incidencia.  
- Disponibilidad del personal.

Se valorará especialmente que el alumnado diseñe un algoritmo que proponga qué tareas deben realizarse primero, justificando los criterios empleados.

---

# 2\. Usuarios y funcionalidades

La aplicación dispondrá de distintos perfiles de usuario. Cada perfil tendrá acceso únicamente a las funcionalidades que le correspondan.

## 2.1. Administrador

El administrador será responsable de la configuración y supervisión general del sistema.

Podrá:

- Dar de alta, editar, consultar y desactivar usuarios.  
- Gestionar roles y permisos.  
- Gestionar animales e instalaciones.  
- Gestionar empleados y veterinarios.  
- Supervisar tareas de limpieza y mantenimiento.  
- Consultar los historiales de los animales.  
- Gestionar las solicitudes de adopción.  
- Consultar estadísticas generales.  
- Revisar incidencias y conversaciones cuando sus permisos lo permitan.  
- Consultar la ocupación de las instalaciones.  
- Lanzar simulaciones de funcionamiento y planificación.

### Simulación de funcionamiento de la protectora

El administrador podrá ejecutar una simulación para comprobar cómo se comportaría la protectora ante diferentes situaciones.

La simulación podrá contemplar:

- Llegada de nuevos animales.  
- Aumento de la ocupación.  
- Aparición de una incidencia sanitaria.  
- Ausencia de uno o varios trabajadores.  
- Acumulación de tareas de limpieza.  
- Necesidad de trasladar animales.  
- Falta de disponibilidad de determinadas instalaciones.

El sistema calculará las consecuencias de la situación planteada y mostrará un informe con los resultados.

Por ejemplo, si varios trabajadores no pueden acudir a su turno, la aplicación podrá identificar las tareas que quedarían sin cubrir, detectar las instalaciones con mayor prioridad y proponer una nueva distribución del trabajo.

El diseño del algoritmo y los criterios empleados quedarán a elección del alumnado, pero deberán estar justificados.

## 2.2. Personal de la protectora

El personal podrá consultar las tareas que tiene asignadas y gestionar su trabajo diario.

Podrá:

- Ver las tareas pendientes.  
- Consultar los detalles de cada instalación.  
- Consultar las fichas de los animales que tiene asignados.  
- Registrar observaciones sobre los animales.  
- Actualizar el estado de las tareas.  
- Registrar incidencias.  
- Consultar instrucciones de cuidado.  
- Comunicarse con otros trabajadores y con los veterinarios.

Cuando un trabajador acceda a una tarea, podrá marcarla como iniciada y, posteriormente, como finalizada.

La aplicación deberá permitir consultar las tareas por prioridad, fecha, zona o estado.

El personal no podrá modificar datos clínicos restringidos ni realizar acciones administrativas para las que no tenga permisos.

## 2.3. Veterinarios

Los veterinarios podrán gestionar la información clínica de los animales que tengan asignados o sobre los que estén autorizados a intervenir.

Podrán:

- Consultar los historiales clínicos.  
- Registrar revisiones.  
- Registrar diagnósticos y tratamientos.  
- Programar revisiones futuras.  
- Registrar vacunaciones y desparasitaciones.  
- Añadir observaciones clínicas.  
- Consultar las tareas veterinarias pendientes.  
- Comunicarse con el personal de la protectora.  
- Atender consultas a distancia.

Cada actuación veterinaria deberá quedar registrada con su fecha, el profesional responsable y la información correspondiente.

El sistema deberá distinguir entre las observaciones generales del animal y los registros clínicos.

También deberá permitir establecer alertas para revisiones próximas, tratamientos pendientes o actuaciones que requieran seguimiento.

### Consultas veterinarias a distancia

La protectora colabora con veterinarios externos que no siempre pueden desplazarse a sus instalaciones.

Por ello, se habilitará un sistema de comunicación que permita al personal solicitar asesoramiento.

El trabajador podrá crear una consulta asociada a un animal, describir la situación y adjuntar fotografías o documentación si la aplicación lo permite.

El veterinario podrá responder, solicitar información adicional y dejar recomendaciones.

La consulta tendrá un estado, por ejemplo: abierta, en revisión, respondida o cerrada.

Las recomendaciones deberán quedar vinculadas al animal y a la consulta correspondiente, sin sustituir el registro clínico que deba realizar el profesional.

## 2.4. Adoptantes y usuarios registrados

Los usuarios externos podrán registrarse en la aplicación para consultar los animales disponibles y solicitar una adopción.

Durante el registro podrán completar un perfil con sus preferencias y las características de su hogar.

Entre otros datos, se podrán recoger:

- Tipo de vivienda: piso, apartamento, casa u otra.  
- Superficie aproximada de la vivienda.  
- Disponibilidad de jardín o terraza.  
- Tamaño del jardín, si procede.  
- Composición de la unidad familiar.  
- Presencia de niños y sus rangos de edad.  
- Existencia de otros animales.  
- Experiencia previa con mascotas.  
- Tiempo disponible para paseos y cuidados.  
- Nivel de actividad habitual.  
- Tamaño de animal preferido.  
- Preferencia por especie.  
- Preferencia por edad.  
- Necesidades especiales que estaría dispuesto a atender.  
- Disponibilidad para asumir determinados cuidados.

Los usuarios podrán modificar sus preferencias en cualquier momento.

La aplicación utilizará estos datos para recomendar los animales que mejor encajen con las características y posibilidades de cada persona.

El sistema no deberá basarse exclusivamente en las preferencias estéticas del usuario, sino también en las necesidades y el bienestar de los animales.

---

# 3\. Algoritmo de compatibilidad entre animales y adoptantes

Esta será una de las partes más importantes del desafío.

La protectora quiere evitar que las adopciones se decidan únicamente por orden de llegada o por la apariencia de los animales. Por ello, solicita un algoritmo que calcule la compatibilidad entre cada animal disponible y cada usuario registrado.

## 3.1. Factores de compatibilidad

El algoritmo deberá comparar las características del animal con las del hogar y el estilo de vida del posible adoptante.

Podrán tenerse en cuenta factores como:

- Especie y tamaño del animal.  
- Tamaño y tipo de vivienda.  
- Existencia de jardín o espacio exterior.  
- Tiempo disponible para cuidados y paseos.  
- Nivel de actividad de la familia.  
- Presencia de niños.  
- Compatibilidad con otros animales.  
- Experiencia previa del adoptante.  
- Necesidades médicas o especiales.  
- Carácter del animal.  
- Nivel de atención que necesita.  
- Restricciones de convivencia.

El alumnado deberá diseñar un sistema de puntuación, ponderación o clasificación que permita comparar las distintas opciones.

## 3.2. Funcionamiento del algoritmo

Cuando un usuario complete su perfil, el sistema analizará los animales que se encuentren disponibles para adopción.

Para cada animal, calculará una puntuación de compatibilidad a partir de los factores definidos.

A continuación, mostrará una lista ordenada de recomendaciones, indicando el grado de compatibilidad y los motivos principales de la recomendación.

Por ejemplo:

Un usuario vive en un piso, no tiene jardín, trabaja fuera de casa varias horas y convive con un gato adulto. El sistema deberá valorar qué animales podrían adaptarse a esas circunstancias.

No bastará con indicar que un animal tiene un 85 % de compatibilidad: la aplicación deberá explicar qué características justifican esa puntuación.

También se deberán contemplar incompatibilidades importantes. Si un animal necesita un entorno o unos cuidados que el usuario no puede proporcionar, el sistema deberá evitar recomendarlo, aunque la puntuación obtenida en otros factores sea elevada.

El algoritmo podrá utilizar pesos diferentes para cada criterio. El alumnado deberá justificar su elección y explicar cómo se calcula la puntuación final.

## 3.3. Resultado y solicitud de adopción

El usuario podrá acceder a la ficha de un animal recomendado y consultar su historia, carácter, necesidades y situación actual.

Desde esa ficha podrá iniciar una solicitud de adopción.

La solicitud tendrá un estado, por ejemplo:

- Pendiente de revisión.  
- En estudio.  
- Entrevista pendiente.  
- Aprobada.  
- Rechazada.  
- Cancelada.  
- Adopción formalizada.

El personal autorizado podrá revisar la solicitud, consultar el perfil del adoptante, registrar observaciones y modificar el estado.

La recomendación automática no supondrá una aprobación automática de la adopción. La decisión final deberá contemplar la valoración del personal de la protectora.

El sistema deberá evitar que dos usuarios formalicen simultáneamente la adopción del mismo animal.

---

# 4\. Gestión del proceso de adopción

La aplicación deberá permitir realizar un seguimiento completo de las solicitudes.

Cada solicitud estará relacionada con un usuario y un animal, y almacenará las fechas, el estado y las observaciones del proceso.

El sistema deberá permitir:

- Registrar una solicitud.  
- Consultar su estado.  
- Revisar las solicitudes recibidas.  
- Aprobar o rechazar solicitudes.  
- Formalizar una adopción.  
- Consultar las adopciones anteriores.

Cuando una adopción se formalice, el animal dejará de aparecer como disponible.

Se deberá conservar su historial y registrar los datos necesarios para conocer el resultado del proceso.

Además, la aplicación podrá permitir que el personal registre seguimientos posteriores para comprobar cómo se adapta el animal a su nuevo hogar.

---

# 5\. Sistema de comunicación mediante chat. Chat con veterinarios.

La aplicación incorporará un sistema de mensajería que permita al personal poder iniciar conversaciones con los veterinarios para consultar dudas relacionadas con los animales.

Cuando una conversación esté vinculada a un animal, se podrá acceder directamente a su ficha.

Los mensajes podrán incluir texto y, opcionalmente, fotografías o documentos.

## Requisitos del chat

El sistema deberá contemplar:

- Envío y recepción de mensajes.  
- Identificación del emisor y del destinatario.  
- Fecha y hora del mensaje.  
- Indicadores de mensajes leídos o pendientes.  
- Notificaciones de nuevos mensajes.  
- Control de acceso a las conversaciones.  
- Actualización en tiempo real.

Para implementar la comunicación en tiempo real se utilizarán WebSockets.

El alumnado deberá decidir cómo organizar las conversaciones, los participantes y los mensajes, así como qué información podrá consultar cada tipo de usuario.

---

# 6\. Informes y estadísticas

El administrador podrá consultar información general sobre el funcionamiento de la protectora.

La aplicación deberá ofrecer, como mínimo, información sobre:

- Número de animales acogidos.  
- Animales disponibles para adopción.  
- Animales adoptados durante un periodo.  
- Ocupación de las instalaciones.  
- Tareas de limpieza pendientes y finalizadas.  
- Incidencias abiertas.  
- Revisiones veterinarias pendientes.  
- Distribución de las tareas entre el personal.  
- Solicitudes de adopción según su estado.  
- Tiempo de estancia de los animales en la protectora.

Se permitirá filtrar los resultados por fechas, especie, zona o estado, según corresponda.

Se valorará la incorporación de gráficos y representaciones visuales que faciliten la interpretación de los datos.

---

# 7\. Consideraciones técnicas y de desarrollo

El proyecto deberá desarrollarse siguiendo una estructura organizada y aplicando los contenidos trabajados durante el curso.

Se tendrán en cuenta los siguientes requisitos en **Desarrollo Web Servidor**:

- Diseño de una base de datos relacional correctamente normalizada.  
- Definición de las entidades y sus relaciones.  
- Uso de migraciones, seeders y factories.  
- Desarrollo del backend con Laravel.  
- Uso de ***Eloquent*** y ***Query Builder*** para el mapeo y la gestión de relaciones.  
- Implementación de una API para la comunicación entre frontend y backend.  
- Protección de rutas y autenticación mediante tokens ***Sanctum***.  
- Control de permisos según el tipo de usuario, ***abilities***.  
- Validación de datos.  
- Implementación del chat y de las notificaciones en tiempo real mediante ***WebSockets***.  
- Organización adecuada del código y separación de responsabilidades.  
- Aplicación de un patrón de diseño de los trabajados en clase, justificando su uso.  
- Pruebas de integración y funcionalidad.

Se tendrán en cuenta los siguientes requisitos en **Desarrollo Web en Entorno Cliente**:

- Código JavaScript Vanilla estructurado y coherente, utilizando el patrón módulo y Vite.  
- Gestión correcta de eventos y formularios.  
- Utilización correcta de funciones y estructuras de almacenamiento JavaScript.  
- Análisis del problema utilizando POO.  
- Peticiones HTTP organizadas en providers.  
- Lógica que afecta al DOM separada del resto de lógica.  
- Pruebas generadas con Vitest

Se tendrán en cuenta los siguientes requisitos en **Proyecto Intermodular**:

- Documentación de Briefing y estudios de viabilidad  
- Historias de usuario correctamente definidas en Github.  
- Asociación de ramas a historias de usuario correctamente vinculadas.  
- En cuanto a la metodología empleada para su desarrollo, será una metodología Scrum  
- Planificación de tareas por unidad funcional y coherencia.  
- Sprints desarrollando lo planificado.

En **líneas generales** se tendrá en cuenta, para todos los módulos:

- Control de versiones mediante Git, utilizando repositorios y ramas de desarrollo.  
- Organización y seguimiento del trabajo mediante un tablero de tareas.  
- Documentación técnica y funcional.

Se deberá prestar especial atención a la seguridad de la información, la protección de las rutas y la validación de los datos recibidos.

Los usuarios únicamente podrán acceder a los datos y ejecutar las operaciones para las que tengan autorización.

---

# 8\. Planificación del proyecto

El alumnado deberá realizar una planificación previa del desarrollo.

Esta planificación incluirá:

- Descomposición del proyecto en funcionalidades concretas.  
- Estimación de dificultad y duración.  
- Definición de las tareas y sus dependencias.  
- Diseño inicial de la base de datos.  
- Elaboración de wireframes.  
- Definición de una guía de estilos.  
- Diseño del mapa de navegación.  
- Organización del trabajo en un tablero.  
- Distribución de responsabilidades, si se trabaja en equipo.  
- Definición de pruebas para validar las funcionalidades.

Se valorará que las tareas sean realistas, estén bien definidas y permitan comprobar el avance del proyecto.

No se considerará suficiente una aplicación que únicamente presente pantallas sin implementar la lógica correspondiente.

---

## Objetivo final

El objetivo no es construir la aplicación más grande posible, sino desarrollar una solución coherente, bien diseñada y funcional que resuelva problemas reales de una protectora de animales.

Deberéis demostrar que sois capaces de diseñar una base de datos compleja, implementar reglas de negocio, gestionar diferentes perfiles de usuario, desarrollar algoritmos de decisión y construir una aplicación web completa.

Y, sobre todo, recordad que detrás de cada registro de la base de datos hay un animal que necesita cuidados y una oportunidad de encontrar un hogar.