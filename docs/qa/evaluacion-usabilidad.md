# Evaluación experta de usabilidad

- **Sistema:** Biblioteca Universitaria
- **Curso:** ISW-622 Pruebas de Software, III-2026, SC-02
- **Fecha:** 29 de noviembre de 2026
- **Estado:** recorrido experto registrado el 29 de noviembre. Revisión documental de tareas, indicadores y capturas completada el 30 de noviembre.

## 1. Objetivo y técnica

Identificar obstáculos en los flujos principales mediante un recorrido experto basado en tareas. El evaluador ejecutó acciones en la interfaz, observó las respuestas del sistema y comprobó la presentación en una ventana móvil de 390 × 844 px. Se usaron los siguientes criterios: claridad de la navegación, visibilidad del resultado, prevención de errores y adaptación al ancho disponible.

Esta evaluación **no incluye participantes humanos**. Por ello no se atribuyen tiempos de tarea, tasas de éxito de usuarios reales ni puntuaciones de satisfacción. Los resultados describen únicamente lo observado por el evaluador.

## 2. Entorno y datos

- Aplicación local en `http://localhost:3001`, con PostgreSQL de pruebas aislado.
- Cuenta ficticia con rol SuperAdmin; datos de libros y socios ficticios.
- Navegador Chromium y viewport móvil de 390 × 844 px para las capturas; recorrido interactivo adicional en el navegador integrado.
- Código evaluado: versión local posterior al commit `b5f0743` (sin cambios de interfaz durante la evaluación).
- Datos creados durante el recorrido: libro `9789999999901`, socio `QA-UX-001` y un préstamo que fue devuelto. Se creó y eliminó el rol temporal `QA Evaluador`. El libro y el socio permanecen en la base local de QA para reproducir el hallazgo UX-002.

## 3. Tareas y resultados observados

| ID | Tarea ejecutada | Resultado observado | Estado |
| --- | --- | --- | --- |
| UX-T01 | Iniciar sesión con cuenta de prueba | Abrió el panel de administración y mostró el rol SuperAdmin. | Completada |
| UX-T02 | Abrir el módulo de biblioteca | Mostró catálogo, socios, préstamos, devoluciones y reporte. | Completada |
| UX-T03 | Buscar un libro por “Historia” | La lista se redujo a “Historia y Sociedad”. | Completada |
| UX-T04 | Agregar un libro ficticio | Mostró “Libro agregado” y el libro apareció en catálogo. | Completada |
| UX-T05 | Editar el título del libro | Mostró “Libro actualizado” y el nuevo título apareció en catálogo. | Completada |
| UX-T06 | Registrar un socio ficticio | Mostró “Socio registrado” y el socio apareció en el selector. | Completada |
| UX-T07 | Prestar el libro al socio | Mostró confirmación y vencimiento el 6 de diciembre de 2026; la disponibilidad bajó de 2 a 1. | Completada |
| UX-T08 | Devolver el ejemplar | Solicitó confirmación; mostró multa ₡0,00 y la disponibilidad volvió a 2. | Completada |
| UX-T09 | Actualizar reporte de vencidos | La tabla continuó sin resultados, coherente con los datos locales observados. | Completada |
| UX-T10 | Intentar eliminar el libro con historial | Solicitó confirmación y luego informó que tiene historial de préstamos; conservó el registro. | Completada con hallazgo UX-002 |
| UX-T11 | Abrir alta de usuario y enviar el formulario vacío | El navegador señaló la identificación como campo obligatorio. No se creó un usuario. | Validación comprobada; alta completa no ejecutada |
| UX-T12 | Crear y eliminar un rol temporal | Mostró confirmación de creación y de eliminación; el rol desapareció de la lista. | Completada |
| UX-T13 | Filtrar auditoría por inicios fallidos | Aplicó el filtro y mostró el estado vacío con paginación “1 de 1”. | Completada |
| UX-T14 | Cerrar sesión | Volvió a la pantalla de acceso. | Completada |

**Indicadores de esta técnica:** 14 tareas o comprobaciones ejecutadas; 13 flujos completados y 1 comprobación parcial de formulario; 2 hallazgos de usabilidad reproducibles. No se observaron errores funcionales en los flujos completados. Estos conteos describen el recorrido, no una tasa de éxito de usuarios.

## 4. Hallazgos

### UX-001 — Desbordamiento horizontal en biblioteca móvil

- **Prioridad:** media.
- **Precondición:** ventana de 390 px de ancho, sesión con acceso al módulo.
- **Pasos:** abrir la biblioteca; observar la tabla del catálogo y los formularios de préstamo.
- **Resultado observado:** el selector de libros supera el ancho visible y obliga a desplazar la página horizontalmente. En las tablas, columnas y acciones quedan fuera del área inicial; la captura completa mide 434 px de ancho para un viewport configurado en 390 px.
- **Impacto:** dificulta encontrar acciones y asociar valores con sus columnas en teléfonos. El desplazamiento horizontal no está señalado claramente en el formulario.
- **Resultado esperado:** controles contenidos dentro del ancho del viewport y tablas con desplazamiento horizontal localizado y visible, o una presentación adaptada para móvil.
- **Evidencia:** [UX-03-biblioteca-movil.png](../../evidencias/ux/UX-03-biblioteca-movil.png) y [UX-05-eliminacion-restringida.png](../../evidencias/ux/UX-05-eliminacion-restringida.png).
- **Recomendación:** aplicar `max-width: 100%` y `box-sizing: border-box` a los selectores; mantener el desplazamiento de tablas dentro de su contenedor y hacer visible la posibilidad de desplazar.

### UX-002 — La restricción de borrado se comunica después de confirmar

- **Prioridad:** baja.
- **Precondición:** libro `9789999999901` con préstamo devuelto e historial conservado.
- **Pasos:** localizar el libro; pulsar “Eliminar”; aceptar la confirmación.
- **Resultado observado:** el botón “Eliminar” estaba disponible; tras la confirmación, el sistema mostró “El libro tiene un historial de préstamos.” No eliminó el libro.
- **Impacto:** hace invertir pasos en una acción imposible y la confirmación puede generar la expectativa de que el borrado se realizará.
- **Resultado esperado:** deshabilitar la acción con una explicación, o informar de la restricción antes de pedir confirmación.
- **Evidencia:** [UX-05-eliminacion-restringida.png](../../evidencias/ux/UX-05-eliminacion-restringida.png).
- **Recomendación:** exponer en la lista si el libro tiene historial y presentar la causa antes de solicitar la confirmación.

## 5. Evidencias visuales

- [UX-01-acceso-movil.png](../../evidencias/ux/UX-01-acceso-movil.png): acceso.
- [UX-02-administracion-movil.png](../../evidencias/ux/UX-02-administracion-movil.png): panel y tablas administrativas.
- [UX-03-biblioteca-movil.png](../../evidencias/ux/UX-03-biblioteca-movil.png): catálogo y flujos bibliotecarios.
- [UX-04-auditoria-movil.png](../../evidencias/ux/UX-04-auditoria-movil.png): filtro y registro.
- [UX-05-eliminacion-restringida.png](../../evidencias/ux/UX-05-eliminacion-restringida.png): restricción de borrado y controles móviles.

Las capturas históricas pueden regenerarse desde la versión `6783b62` en un entorno local, con `python scripts/capturar-ux.py`, el `.env` de QA y el libro con historial usado para UX-002. En la versión corregida el control «Eliminar» deja de aparecer para ese libro.

## 6. Revisión de las capturas

| Evidencia | Observación verificable | Correspondencia con el recorrido |
| --- | --- | --- |
| UX-01 | Campos de correo y contraseña etiquetados, con botón de ingreso visible. | Pantalla inicial de UX-T01. |
| UX-02 | El panel muestra la sesión ficticia con rol SuperAdmin y enlaces a Biblioteca y Auditoría. | Estado posterior de UX-T01. |
| UX-03 | Se ven los módulos de biblioteca, el título editado y el selector de libros fuera del ancho de su tarjeta. | UX-T02, estado posterior de UX-T05 y hallazgo UX-001. |
| UX-04 | Filtro de inicio fallido seleccionado, texto de ausencia de registros y página 1 de 1. | Resultado de UX-T13. |
| UX-05 | Mensaje sobre el historial de préstamos, columna de acciones visible y fila con ubicación QA-1. El selector vuelve a sobresalir. | Estado posterior de UX-T10 y respaldo visual de UX-001 y UX-002. La secuencia de confirmación se documenta en UX-T10. |

Las capturas UX-03 y UX-05 miden 434 px de ancho frente al viewport configurado de 390 px, una diferencia de 44 px. La revisión conservó el conteo de 14 tareas, 13 completadas y una parcial, a partir del registro UX-T01 a UX-T14. Las capturas muestran estados puntuales. La secuencia y los resultados intermedios proceden de la tabla del recorrido.

## 7. Evaluación y límites

Los flujos principales ofrecen mensajes de confirmación comprensibles y permiten completar las operaciones probadas. Los dos hallazgos afectan principalmente a la prevención de errores y al uso móvil. Se recomienda atender UX-001 antes de utilizar la aplicación habitualmente en teléfonos y mejorar UX-002 en la siguiente iteración.

La evaluación cubrió una cuenta SuperAdmin y una base local ficticia. No constituye una prueba con usuarios, no mide tiempos ni satisfacción y no revisa todas las combinaciones de rol, datos o tamaño de pantalla. Las pruebas automatizadas de seguridad y permisos están registradas por separado en [registro-tecnico.md](registro-tecnico.md).

## 8. Verificación de las correcciones

El 30 de noviembre se verificó `d645ad5` con Edge y un viewport de 390 × 844 px. UX-001 quedó corregido: la página y el viewport midieron 390 px de ancho, el selector se mantuvo dentro de su tarjeta y la tabla conservó el desplazamiento interno. UX-002 quedó corregido: el libro con historial mostró la explicación directamente y la acción de borrado no apareció. Ambos resultados están registrados en [EV-004](../../evidencias/EV-004-recorridos-finales.txt).
