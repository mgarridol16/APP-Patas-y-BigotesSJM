# Análisis de Viabilidad

### Criterios del Semáforo

- 🟢 **Viable**
- 🟡 **Viable con condiciones**
- 🔴 **No viable actualmente**

---

| Dimensión     | Pregunta clave                                                    | Valoración | Justificación | Acción |
| :------------ | :---------------------------------------------------------------- | :--------: | :------------ | :----- |
| Técnica | ¿Tenemos conocimientos y tecnología para hacerlo? | 🟢 Viable | Todo lo que pide el enunciado (Laravel, Eloquent, Query Builder, Sanctum, abilities, WebSockets, Vite, Vitest, base de datos relacional) es contenido que estamos viendo en clase en DWS y DWEC, y ya tenemos el esqueleto de ambos proyectos montado. El riesgo está en la complejidad: dos algoritmos propios, chat en tiempo real y 4 perfiles. | Seguir lo que se ve en clase; para lo nuevo (Reverb/WebSockets, diseño de los algoritmos) documentación oficial y preguntar a los profes en cuanto aparezca la primera duda. |
| Temporal | ¿Podemos terminarlo dentro del plazo? | 🟡 Viable con condiciones | Es un proyecto grande (9 áreas de necesidad) para 3 personas que además tenemos el resto de módulos y semanas de exámenes. Con sprints de una semana y recortando lo menos valioso (simulación, gráficos avanzados) si nos atrasamos, se puede llegar. | Planificación por sprints con velocity real; si un sprint se queda corto, se recorta alcance y se documenta el porqué, no se trabaja hasta las 3 de la mañana. |
| Económica | ¿Los recursos necesarios están disponibles? | 🟢 Viable | Todo es gratis: PHP + Laravel en local, npm + Vite, GitHub free, base de datos local, imágenes de placeholder. No hay que comprar ninguna licencia. | Usar el material de clase, la documentación oficial y lo que pongan en el aula virtual. |
| Operativa | ¿La solución podrá utilizarse realmente? | 🟢 Viable | Es una web: la usa cualquiera con un navegador, sin instalar nada. La protectora del caso es ficticia, así que "utilizarse realmente" se demuestra con el seed de datos y la demo. | Antes de entregar, probar en más de un navegador, verificar el chat en tiempo real con dos perfiles a la vez y que los perfiles no accedan a lo que no les toca. |
| Legal | ¿Podemos desarrollarla y utilizar los datos implicados? | 🟢 Viable | La protectora, los animales, el personal y los adoptantes son ficticios: el seed y las pruebas solo contienen datos inventados, sin datos personales reales ni fotos de personas reales. | No meter nunca datos reales de nadie ni fotos reales de animales; si algún día se publica online, revisar que no haya nada personal y que las contraseñas de prueba no sean sensibles. |
