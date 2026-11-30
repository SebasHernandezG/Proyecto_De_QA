# Informe de pruebas de Biblioteca Universitaria

**Universidad Técnica Nacional**  
Ingeniería en Software · ISW-622 Pruebas de Software  
III cuatrimestre de 2026 · Grupo SC-02  
Equipo de QA: Laura Martínez y Jefry Hernández  
Ejecución de referencia: 29 de noviembre de 2026  
Verificación final: 30 de noviembre de 2026

## Tabla de contenidos

1. [Introducción](#introducción)
2. [Resultados](#resultados)
3. [Evaluación](#evaluación)
4. [Recomendaciones](#recomendaciones)
5. [Anexos](#anexos)

## Introducción

Biblioteca Universitaria administra catálogo, socios y circulación con permisos por rol y auditoría. Este informe consolida el ciclo local de QA y aplica los criterios del [plan de pruebas](plan-pruebas.md). La línea base usó Windows, Node.js 26.7.0, npm 11.19.0 y PostgreSQL 16 aislado. La verificación final evaluó `d645ad5` en Windows con Node.js 26.13.0, npm 11.20.0 y PostgreSQL 18 aislado, usando Edge 158.0.4370.45 para los recorridos de navegador. La preparación y las cuentas ficticias se describen en el [registro técnico](registro-tecnico.md). Los datos de contacto y la coordinación se completan en la copia privada de entrega.

## Resultados

| Ejecución | Suites aprobadas | Pruebas aprobadas | Fallidas | Omitidas |
| --- | ---: | ---: | ---: | ---: |
| [EV-001, validación unitaria](../../evidencias/EV-001-validacion-unitaria.txt) | 1 | 23 | 0 | 0 |
| [EV-002, suite integrada inicial](../../evidencias/EV-002-suite-integrada.txt) | 6 | 92 | 0 | 21 |
| [EV-003, suite completa con cuentas de prueba](../../evidencias/EV-003-suite-completa.txt) | 6 | 113 | 0 | 0 |
| [EV-005, suite final de regresión](../../evidencias/EV-005-regresion-final.txt) | 6 | 113 | 0 | 0 |

Las corridas comparten casos. EV-003 es la línea base de la suite completa y EV-005 corresponde a la versión con las correcciones. [EV-004](../../evidencias/EV-004-recorridos-finales.txt) registra los casos de navegador por código. Los reportes originales de `reports/` pertenecen a la aplicación facilitada, según el [índice de evidencias](../../evidencias/README.md).

### Pruebas unitarias

EV-001 aprobó 23 de 23 comprobaciones de texto, identificadores y listas de identificadores con Jest. La suite de validación volvió a aprobarse en EV-005. Se cumple el umbral unitario del 100 %.

### Pruebas funcionales

La suite de biblioteca de EV-003 aprobó las verificaciones automatizadas incluidas, entre ellas el CRUD de catálogo con datos mínimos. El [recorrido experto](evaluacion-usabilidad.md#3-tareas-y-resultados-observados) aporta evidencia adicional de inicio y cierre de sesión, búsqueda y edición de libros, alta de socio, préstamo, devolución, consulta de vencidos, creación y eliminación de rol, y filtro de auditoría. En el préstamo observado, la disponibilidad pasó de 2 a 1 y volvió a 2 tras la devolución. El reporte se observó vacío para los datos usados. El formulario de alta de usuario solo se comprobó con datos obligatorios ausentes.

En EV-004 aprobaron los 11 casos FUN-01 a FUN-11, incluidos todos los de prioridad alta. Se verificaron el retiro del libro agotado del selector, la persistencia de la devolución y la exclusión de los préstamos vigentes y devueltos del reporte de vencidos. El resultado funcional es de 11/11 (100 %), sobre el mínimo del 90 %.

### Pruebas de regresión

REG-01 repitió el acceso, préstamo y devolución en una segunda sesión y con un libro distinto. El saldo se conservó entre el inicio y el fin del flujo (1 → 0 → 1). EV-004 también verifica las dos correcciones de usabilidad. REG-02 conservó las seis suites y las 113 aprobaciones de EV-003, sin fallos ni omisiones. Ambos casos de regresión aprobaron (2/2, 100 %).

### Pruebas de seguridad

EV-005 reportó aprobadas las suites de sesión, seguridad, auditoría, permisos y biblioteca. En EV-004 también aprobaron SEG-01 y SEG-02, que verifican el acceso de solo lectura del Auditor y la solicitud de autenticación tras cerrar sesión. En las comprobaciones ejecutadas y los defectos registrados no se documentaron vulnerabilidades confirmadas ni defectos de seguridad altos o críticos abiertos. La cifra de 113 aprobaciones corresponde al total integrado, incluida la validación unitaria.

### Evaluación experta de usabilidad

La evaluación recorrió tareas con una cuenta ficticia SuperAdmin en Chromium, con viewport móvil de 390 × 844 px. Se observaron navegación, visibilidad de resultados, prevención de errores y adaptación al ancho. El registro contiene 14 tareas o comprobaciones, con 13 completadas y una parcial. Se revisaron cinco capturas. Se confirmaron dos hallazgos documentados, el desbordamiento móvil y el aviso de borrado después de confirmar. La captura de biblioteca midió 434 px de ancho, 44 px por encima del viewport.

Los indicadores corresponden a la observación experta. No hubo participantes humanos. En la versión final aprobaron USA-01, USA-02 y los cuatro ítems observables del anexo C. El ancho del documento fue de 390 px con viewport de 390 px y el aviso sobre historial se mostró sin pedir confirmación. La lista de chequeo obtuvo 4/4 (100 %) y no se observó bloqueo de las tareas críticas probadas. Véase la [revisión de las capturas originales](evaluacion-usabilidad.md#6-revisión-de-las-capturas).

## Evaluación

La versión `d645ad5` superó los criterios técnicos del plan para el alcance ejecutado. Las 113 pruebas automatizadas aprobaron y se conservaron los resultados de la línea base. Los casos de navegador cubrieron catálogo, circulación, administración, auditoría y controles de sesión. Los dos defectos de usabilidad quedaron corregidos y verificados. La conformidad académica del equipo se registra en la entrega privada.

## Recomendaciones

1. Conservar EV-004 y EV-005 como referencia para futuras modificaciones de catálogo, circulación, roles y sesiones.
2. Repetir las comprobaciones de ancho y restricciones de borrado cuando cambien las vistas o las reglas del catálogo.

## Anexos

### A. Casos y fuentes

| Cobertura | Referencias |
| --- | --- |
| Validación unitaria | UNI-01 y EV-001. |
| Biblioteca y administración | FUN-01 a FUN-11 en EV-004 y recorrido histórico UX-T01 a UX-T14. |
| Regresión | REG-01 en EV-004 y REG-02 en EV-005. EV-003 sirve de línea base. |
| Seguridad | SEG-01 y SEG-02 en EV-004 y suites registradas en EV-005. |
| Usabilidad | USA-01, USA-02 y verificaciones UX-001 y UX-002 en EV-004. Capturas UX-01 a UX-05 del recorrido original. |

Consultar el [catálogo de casos](casos-prueba.md) para precondiciones, pasos, entorno y resultados esperados.

### B. Registro de defectos

| Código | Defecto y resultado esperado | Prioridad / severidad propuesta | Estado y evidencia |
| --- | --- | --- | --- |
| UX-001 | El selector de libros superaba el ancho móvil. Se espera contener los controles y desplazar las tablas dentro de su área. | Media / moderada | Corregido y verificado en EV-004. [Ficha original](evaluacion-usabilidad.md#ux-001--desbordamiento-horizontal-en-biblioteca-móvil). |
| UX-002 | El aviso por historial aparecía después de confirmar el borrado. Se espera advertir antes de pedir confirmación. | Baja / menor | Corregido y verificado en EV-004. [Ficha original](evaluacion-usabilidad.md#ux-002--la-restricción-de-borrado-se-comunica-después-de-confirmar). |

Para verificar una corrección, registrar código, encargado, commit, fecha, equipo y software, sistema operativo, navegador y resolución, datos de prueba, precondiciones, pasos, resultado esperado y obtenido, prioridad, severidad, estado y evidencia. El entorno original de ambos hallazgos figura en la [evaluación experta](evaluacion-usabilidad.md#2-entorno-y-datos).

### C. Lista de chequeo del recorrido experto

| Criterio | Comprobación de cierre | Resultado |
| --- | --- | --- |
| Claridad de navegación | Entrada al panel, búsqueda en Biblioteca y filtro de Auditoría, USA-01 y USA-02. | Cumple |
| Visibilidad del resultado | Panel de bienvenida, resultado de búsqueda y evento de Auditoría, USA-01 y USA-02. | Cumple |
| Prevención de errores | Exclusión del libro agotado y aviso de historial sin acción de borrado, FUN-06 y UX-002. | Cumple |
| Adaptación al ancho | Selector contenido, desplazamiento en la tabla y página de 390 px, UX-001. | Cumple |

Los resultados detallados y los archivos de cada captura están enlazados en la [evaluación experta](evaluacion-usabilidad.md#5-evidencias-visuales).
