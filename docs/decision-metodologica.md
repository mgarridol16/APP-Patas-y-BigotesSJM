# Decisión metodológica — Patas y Bigotes

Antes de empezar a programar tenemos que decidir cómo nos organizamos. Lo que hemos hecho es: analizar el proyecto, ver qué criterios nos importan, puntuar las opciones y al final elegir la que más nos encaja.

## Paso 1. Enfoques que tenemos

Las opciones que nos dieron son estas:

| Enfoque | De qué va |
| --- | --- |
| Predictivo | Se planifica todo al principio y se sigue el plan sin cambiar casi nada |
| Scrum | Trabajar por sprints cortos, con roles, reuniones y un backlog priorizado |
| Kanban | Flujo continuo con un tablero de columnas y tarjetas, sin ciclos fijos |
| Scrumban | Una mezcla de Kanban y Scrum, lo mejor de los dos según como se mire |

La verdad es que las metodologías son herramientas, no religiones. No se trata de elegir la que quede mejor en el readme, sino la que funcione para cómo trabajamos nosotros. Y hay un dato que cambia el análisis respecto a proyectos anteriores: **el enunciado del proyecto intermodular exige Scrum** ("En cuanto a la metodología empleada para su desarrollo, será una metodología Scrum"). Eso lo tenemos muy presente en todo el análisis.

## Paso 2. Analizamos nuestro proyecto

Esto lo hemos sacado del briefing, del análisis de necesidades y de las incertidumbres.

| Pregunta | Respuesta |
| --- | --- |
| ¿Tenemos todos los requisitos definidos? | En gran parte, sí: el enunciado es detallado (9 áreas, 4 perfiles con permisos, requisitos técnicos de los tres módulos). Lo que queda es: los 3 algoritmos que nos dejan a elección (compatibilidad, priorización, simulación) y unas cuantas preguntas abiertas (motor de base de datos, proveedor de WebSockets, alcance exacto de la primera evaluación). |
| ¿Es probable que aparezcan nuevos requisitos? | Menos que en un proyecto pequeño, pero sí: los profesores pueden aclarar qué se espera en la primera evaluación y ajustar algún detalle. |
| ¿El producto se puede dividir en incrementos? | Sí, y muy limpio: 9 áreas de necesidad, 54 historias en 9 épicas. Cada área es un incremento demostrable. |
| ¿Podemos obtener feedback frecuente? | Sí: los profesores están disponibles y nosotros mismos usamos la app (los datos son ficticios, así que la demo es nuestra prueba). |
| ¿Trabajamos en equipo? | **Sí, somos 3.** Esto es nuevo respecto a mis proyectos anteriores y cambia mucho el peso de los criterios. |
| ¿Tenemos un plazo definido? | A medias: el enunciado habla de una primera evaluación, pero la fecha concreta no la tenemos todavía (está en las incertidumbres). |
| ¿Cuánto tiempo tenemos disponible? | Unas 10-15 h reales por semana por persona, menos en semanas de exámenes de los otros módulos. |
| ¿Existen dependencias importantes? | Sí, y son claras: N5 (adopción) depende de N1 (animales disponibles) y N9 (adoptantes registrados); N4 (limpieza) depende de N2 (instalaciones) y N3 (trabajadores); N6 (chat) depende de N9; N7 y N8 consumen todo lo anterior. |
| ¿Necesitamos mostrar avances periódicamente? | Sí: el módulo pide sprints desarrollando lo planificado, ramas vinculadas a historias y tablero de seguimiento. |
| ¿Esperamos cambios durante el desarrollo? | Moderados: el enunciado es estable, pero las aclaraciones de los profesores pueden mover detalles. |

### Qué significa esto para cómo trabajamos

| Situación | Consecuencia |
| --- | --- |
| El enunciado exige Scrum | Scrum es la opción que cumple el requisito del módulo; las demás no |
| Somos 3 personas | La coordinación empieza a importar: roles, ceremonias cortas y tablero compartido |
| El producto se divide en 9 áreas limpias | Encaja con sprints por área funcional, como pide el enunciado ("planificación de tareas por unidad funcional") |
| No tenemos la fecha exacta de la evaluación | Sprints de una semana para poder recortar alcance si llegamos tarde |
| Hay semanas de exámenes | La metodología tiene que aguantar semanas malas sin romperse |
| Queremos feedback con los profesores | Entregas incrementales demostrables cada semana |

## Paso 3. Criterios de decisión

Estos son los criterios que nos importan de verdad y por qué:

| Criterio | Importancia | Por qué nos importa |
| --- | --- | --- |
| Adecuación a lo que exige el módulo | Alta | El enunciado exige Scrum: elegir otra cosa es incumplir un requisito, por bueno que sea el resto |
| Adaptación a cambios | Alta | Nos quedan dudas abiertas y los profesores pueden ajustar el alcance |
| Trabajo en equipo | Alta | Somos 3, no 1: la coordinación, el reparto y la visibilidad pesan de verdad |
| Entregas incrementales | Alta | El producto se divide solo en 9 áreas y queremos ir demostrando avance cada semana |
| Facilidad de planificación | Media | Con un backlog claro nos basta, no hace falta planificar el proyecto entero de golpe |
| Simplicidad | Alta | No podemos permitirnos que la metodología nos quite más tiempo que el código |
| Feedback frecuente | Alta | Los profesores están disponibles y probamos la app a diario |
| Coste organizativo | Media | Cada hora de reunión es una hora menos de programar (queda englobado con simplicidad en la matriz) |
| Facilidad para usarla con GitHub | Media | El código y el seguimiento viven en GitHub: Issues, Projects y ramas |

## Paso 4. Matriz de decisión

Puntuamos del 1 al 5, donde 1 es que encaja mal y 5 que encaja bien. Abajo de cada una pongo por qué.

| Criterio | Importancia | Predictivo | Scrum | Kanban | Híbrido (Scrumban) |
| --- | --- | --- | --- | --- | --- |
| Adecuación a lo que exige el módulo | Alta | 1 | 5 | 1 | 2 |
| Adaptación a cambios | Alta | 1 | 4 | 5 | 5 |
| Trabajo en equipo (3 personas) | Alta | 2 | 5 | 4 | 4 |
| Entregas incrementales | Alta | 2 | 5 | 4 | 5 |
| Simplicidad | Alta | 3 | 2 | 5 | 3 |
| Feedback frecuente | Alta | 1 | 5 | 4 | 5 |
| **Total** | | **10** | **26** | **23** | **24** |

Justificación de las puntuaciones:

**Predictivo**
- Adecuación al módulo 1: el módulo pide Scrum; un plan predictivo no cumple.
- Adaptación 1: el plan se cierra al principio y cualquier cambio de la profe obliga a rehacerlo todo.
- Equipo 2: no hay mecanismo de coordinación ni de visibilidad del trabajo de los 3.
- Entregas 2: normalmente la entrega es una sola vez al final.
- Simplicidad 3: el concepto es simple, pero luego vienen fases, cronogramas y documentación pesada.
- Feedback 1: llega al final, cuando ya está todo montado.

**Scrum**
- Adecuación al módulo 5: es exactamente lo que el enunciado exige: sprints, planificación por unidad funcional, tablero, ramas por historia.
- Adaptación 4: con sprints cortos se puede replantear al final de cada uno.
- Equipo 5: está pensado para equipos de 3 a 9 personas; somos 3. Los roles y las ceremonias coordinan al equipo sin reuniones eternas.
- Entregas 5: cada sprint deja un incremento demostrable (un área funcional funcionando).
- Simplicidad 2: ceremonias y artefactos tienen coste; con 3 personas y otros módulos encima hay que acortarlas.
- Feedback 5: revisión fija al final de cada sprint.

**Kanban**
- Adecuación al módulo 1: el módulo exige Scrum y sus entregables (sprints planificados) no existen en Kanban.
- Adaptación 5: flujo continuo, un cambio entra al tablero en el momento.
- Equipo 4: el tablero da visibilidad, pero sin ciclos no hay un punto natural de "entrega".
- Entregas 4: las historias salen una a una, aunque no obliga a pensar en incrementos demostrables.
- Simplicidad 5: un tablero con columnas se entiende en cinco minutos.
- Feedback 4: feedback al cerrar cada historia, sin esperar a ciclos.

**Híbrido (Scrumban)**
- Adecuación al módulo 2: mantiene parte de Scrum, pero "sprint" a medias puede no convencer al evaluador.
- Adaptación 5: igual que Kanban, con puntos de revisión por medio.
- Equipo 4: un poco de ceremonia que aquí sí hace falta.
- Entregas 5: flujo continuo más revisiones.
- Simplicidad 3: ni tan simple como Kanban ni tan completo como Scrum.
- Feedback 5: combinación de flujo continuo con revisión.

## Paso 5. Lo que nos diría un consultor de metodologías

Con lo de arriba le pasamos el análisis a la IA haciéndola pasar por consultora de gestión de proyectos, y nos pareció interesante lo que señaló, así que lo dejamos por escrito para revisar la decisión:

1. **El criterio dominante lo pone el módulo, no nosotros**: en proyectos anteriores la metodología la elegíamos nosotros; aquí el enunciado ya la elige por nosotros. La matriz se mantiene como verificación (para comprobar que Scrum no es una mala elección), pero la decisión real es una exigencia del enunciado. Eso hay que decirlo con claridad en la documentación.

2. **Puntuaciones discutibles**: Kanban con 1 en "adecuación al módulo" es defensible, pero alguien podría ponerle 2 (el tablero y el seguimiento por historias sí se piden en general). Scrum con 2 en simplicidad es el talón de Aquiles: con 3 personas y semanas de exámenes, las ceremonias mal hechas devoran tiempo.

3. **Contradicciones**: decimos que no tenemos la fecha exacta de la evaluación, pero planificamos sprints cerrados de una semana; si la evaluación llega antes de lo esperado, el sprint fijo se convierte en riesgo. Y decimos que los requisitos están "en gran parte" definidos, pero los tres algoritmos (que son lo más valorado del proyecto) son decisiones nuestras todavía sin bocetar.

4. **Cosas que no hemos tenido en cuenta**: que parte del entregable es documentación (briefing, viabilidad, incertidumbres, historias, sprints), no solo código; que las semanas de exámenes de DWS y DWEC pueden dejar una semana con casi cero horas, y un sprint figo no lo absorbe bien; que la definición de "hecho" (Definition of Done) no está cerrada todavía, y sin ella el tablero da una falsa sensación de avance; y que la coordinación de 3 personas sobre dos repositorios (backend y frontend) requiere una rama por historia bien definida para no pisarnos.

5. **Consecuencias de cada opción**:

| Alternativa | Qué pasaría si la elegimos |
| --- | --- |
| Predictivo | No cumple el requisito del módulo y el primer cambio de la profe rompe el plan |
| Scrum | Cumple el módulo, los sprints dan incrementos demostrables y el equipo se coordina; el riesgo es el coste de las ceremonias, que mitigamos acortándolas |
| Kanban | Trabajaría bien en la práctica, pero entregaríamos un proyecto que no usa la metodología que pide el enunciado |
| Scrumban | Solución intermedia que no convence: ni Scrum completo (módulo) ni Kanban puro (flexibilidad) |

## Paso 6. La decisión

### Elegimos Scrum con sprints de una semana

Como nos pide el enunciado. No es una elección estética: el módulo lo exige, y la matriz confirma que además nos encaja (es la opción con más puntuaciones altas: equipo de 3, incrementos por área, feedback semanal y cumplimiento del módulo).

### Por qué

1. **El módulo lo exige**: Proyecto Intermodular pide metodología Scrum, sprints desarrollando lo planificado, planificación por unidad funcional y ramas asociadas a historias.
2. **Somos 3**: Scrum está pensado para equipos de 3 a 9; los roles y las ceremonias nos dan coordinación real.
3. **El producto se divide solo**: las 9 áreas de necesidad son 9 bloques de trabajo naturales, y las 54 historias de `historias.md` son las tarjetas del backlog.
4. **Semanas malas**: si una semana cae un examen y no damos el sprint, recortamos alcance y lo documentamos; el sprint fijo nos obliga a priorizar en vez de arrastrar.

### Cómo lo acortamos para que no nos coma el tiempo

| Ceremonia | Cómo la hacemos |
| --- | --- |
| Sprint Planning | 1 sesión al inicio de la semana: elegimos historias del backlog, las descomponemos en tareas con horas y asignamos. Máximo 1 hora. |
| Daily | 10 minutos, por videollamada o por chat escrito si estamos en clase: qué he hecho, qué haré, qué me bloquea. Sin reuniones eternas. |
| Sprint Review | Al final de la semana: demostramos lo hecho (la app funcionando) y recogemos comentarios de los profesores. |
| Retrospectiva | 15 minutos: qué funciona, qué no, un cambio para la siguiente semana. |

### Reglas con las que vamos a trabajar

| Regla | Motivo |
| --- | --- |
| Máximo 2 tareas por persona "en curso" | Para no empezar cinco cosas y no terminar ninguna |
| Una historia solo va a "Done" si cumple la Definition of Done (ver `sprint-1.md`) | Para no engañarnos con el avance |
| Cada historia tiene su propia rama en GitHub, vinculada al issue | Lo exige el enunciado y evita pisarnos entre los 3 |
| La documentación también va en el tablero | Porque parte del entregable es documental |
| Si la profe pide algo nuevo, es una historia nueva en el backlog, no un parche suelto | Para mantener el plan visible |
| Si una semana no damos el sprint, recortamos alcance y lo documentamos | Mejor un sprint pequeño entregado que uno grande a medias |

### Las otras, ¿por qué no?

- **Predictivo**: no cumple el módulo y con las dudas abiertas (algoritmos, fecha de evaluación) el primer cambio lo rompe.
- **Kanban**: en la práctica trabajaría, pero no es Scrum: no cumpliríamos un requisito explícito del enunciado.
- **Scrumban**: queda como plan B. Si en dos o tres sprints vemos que las ceremonias nos comen demasiado tiempo, pasamos a Scrumban (tablero + sprints sueltos) y lo documentamos como evolución de la metodología.

En resumen: el enunciado ya eligió por nosotros, la matriz confirma que Scrum nos encaja (equipo de 3, 9 áreas limpias, incrementos semanales) y las ceremonias las reducimos al mínimo para que la metodología no nos robe tiempo de código.
