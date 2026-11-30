# Informe de pruebas de Biblioteca Universitaria

**Universidad Técnica Nacional**  
Ingeniería en Software · ISW-622 Pruebas de Software  
III cuatrimestre de 2026 · Grupo SC-02  
Equipo de QA: Laura Martínez y Jefry Hernández  
Ejecución de referencia: 29 de noviembre de 2026  
Consolidación: 30 de noviembre de 2026

## Tabla de contenidos

1. [Introducción](#introducción)
2. [Resultados](#resultados)
3. [Evaluación](#evaluación)
4. [Recomendaciones](#recomendaciones)
5. [Anexos](#anexos)

## Introducción

Biblioteca Universitaria administra catálogo, socios y circulación con permisos por rol y auditoría. Este informe consolida la evidencia disponible del ciclo local de QA y la compara con los criterios del [plan de pruebas](plan-pruebas.md). El entorno de integración usó Windows, Node.js 26.7.0, npm 11.19.0 y PostgreSQL 16 aislado. La configuración y las cuentas ficticias se describen en el [registro técnico](registro-tecnico.md). Los datos de contacto y la coordinación se completan en la copia privada de entrega.

## Resultados

| Ejecución | Suites aprobadas | Pruebas aprobadas | Fallidas | Omitidas |
| --- | ---: | ---: | ---: | ---: |
| [EV-001, validación unitaria](../../evidencias/EV-001-validacion-unitaria.txt) | 1 | 23 | 0 | 0 |
| [EV-002, suite integrada inicial](../../evidencias/EV-002-suite-integrada.txt) | 6 | 92 | 0 | 21 |
| [EV-003, suite completa con cuentas de prueba](../../evidencias/EV-003-suite-completa.txt) | 6 | 113 | 0 | 0 |

Las corridas comparten casos. EV-003 corresponde a la línea base con cobertura completa de la suite existente. Los reportes originales de `reports/` pertenecen a la aplicación facilitada, según el [índice de evidencias](../../evidencias/README.md).

### Pruebas unitarias

EV-001 aprobó 23 de 23 comprobaciones de texto, identificadores y listas de identificadores con Jest. Cumple el umbral unitario de 100 % para la corrida registrada. EV-003 volvió a incluir la suite de validación.

### Pruebas funcionales

La suite de biblioteca de EV-003 aprobó las verificaciones automatizadas incluidas, entre ellas el CRUD de catálogo con datos mínimos. El [recorrido experto](evaluacion-usabilidad.md#3-tareas-y-resultados-observados) aporta evidencia adicional de inicio y cierre de sesión, búsqueda y edición de libros, alta de socio, préstamo, devolución, consulta de vencidos, creación y eliminación de rol, y filtro de auditoría. En el préstamo observado, la disponibilidad pasó de 2 a 1 y volvió a 2 tras la devolución. El reporte se observó vacío para los datos usados. El formulario de alta de usuario solo se comprobó con datos obligatorios ausentes.

La restricción de borrado de libros con historial conservó el registro. El momento en que se comunica esa restricción quedó documentado como [UX-002](evaluacion-usabilidad.md#ux-002--la-restricción-de-borrado-se-comunica-después-de-confirmar). Queda pendiente una ejecución formal del catálogo FUN-01 a FUN-11 con resultado y evidencia por caso, por lo que todavía no se calcula la aprobación funcional del plan.

### Pruebas de regresión

La comparación disponible se limita a EV-002 y EV-003. Después de configurar las cuentas ficticias, las 21 pruebas omitidas se ejecutaron y aprobaron. Las seis suites terminaron aprobadas en ambas corridas. Esto establece una línea base reproducible para REG-02. No consta una corrida de REG-01 ni una verificación posterior a correcciones de los hallazgos. El criterio formal de regresión queda pendiente.

### Pruebas de seguridad

EV-003 reportó como aprobadas las suites de sesión, seguridad, auditoría, permisos y biblioteca. La revisión incluye controles de acceso por rol, sesión, protección de operaciones y encabezados HTTP. Los registros aportados no documentan vulnerabilidades confirmadas en las comprobaciones ejecutadas. La cifra de 113 aprobaciones corresponde al total integrado, que también incluye validación unitaria. La corrida satisface la condición de ejecución completa para la suite existente. Su alcance está delimitado por los casos registrados.

### Evaluación experta de usabilidad

La evaluación recorrió tareas con una cuenta ficticia SuperAdmin en Chromium, con viewport móvil de 390 × 844 px. Se observaron navegación, visibilidad de resultados, prevención de errores y adaptación al ancho. El registro contiene 14 tareas o comprobaciones, con 13 completadas y una parcial. Se revisaron cinco capturas. Se confirmaron dos hallazgos documentados, el desbordamiento móvil y el aviso de borrado después de confirmar. La captura de biblioteca midió 434 px de ancho, 44 px por encima del viewport.

Los indicadores corresponden a la observación experta. No hubo participantes humanos. El 80 % del plan requiere calificar cada ítem de la lista de chequeo. El registro original permite verificar observaciones, pero no contiene una calificación completa por ítem. Véase la [revisión de las capturas](evaluacion-usabilidad.md#6-revisión-de-las-capturas).

## Evaluación

La evaluación integrada del ciclo se apoya en tres hitos documentados: la validación unitaria inicial, la ampliación de cobertura con las cuentas ficticias y el recorrido experto. Los resultados permiten considerar aprobada la línea base unitaria y registrar evidencia favorable sobre los controles automatizados de seguridad. El acceso, el préstamo y la devolución se observaron en el recorrido experto. El cumplimiento global del plan queda por determinar con los registros formales de funcionalidad, regresión y usabilidad.

El curso de acción propuesto para revisión del equipo es corregir primero el desbordamiento móvil por su efecto sobre varios controles, verificar el aviso de borrado y repetir los casos afectados sobre la versión candidata. La revisión conjunta del equipo se debe registrar cuando ocurra.

## Recomendaciones

1. Corregir UX-001 y comprobar que el selector de libros se contiene en la tarjeta, que la página conserva el ancho del viewport y que el desplazamiento de las tablas permite identificar filas y acciones.
2. Corregir UX-002 y comprobar que la restricción se muestra antes de solicitar confirmación, conservando el libro con historial.
3. Ejecutar los casos funcionales y de regresión sobre un commit identificado, con evidencia por caso y nueva verificación de cualquier corrección.
4. En la siguiente evaluación experta registrar cada criterio observable como cumple, no cumple o no aplica, con su captura o resultado asociado.

## Anexos

### A. Casos y fuentes

| Cobertura | Referencias |
| --- | --- |
| Validación unitaria | UNI-01 y EV-001. |
| Biblioteca y administración | FUN-01 a FUN-11 y recorrido UX-T01 a UX-T14, con alcances distintos. |
| Regresión | REG-01 y REG-02. EV-002 y EV-003 sirven como línea base de comparación. |
| Seguridad | SEG-01, SEG-02 y suites registradas en EV-003. |
| Usabilidad | USA-01 y USA-02, recorrido experto y capturas UX-01 a UX-05. |

Consultar el [catálogo de casos](casos-prueba.md) para precondiciones, pasos, entorno y resultados esperados.

### B. Registro de defectos

| Código | Defecto y resultado esperado | Prioridad / severidad propuesta | Estado y evidencia |
| --- | --- | --- | --- |
| UX-001 | El selector de libros supera el ancho móvil. Se espera que los controles queden contenidos y las tablas se puedan desplazar dentro de su área. | Media / moderada | Documentado. [Ficha con pasos y evidencia](evaluacion-usabilidad.md#ux-001--desbordamiento-horizontal-en-biblioteca-móvil). |
| UX-002 | El aviso por historial aparece después de confirmar el borrado. Se espera advertir antes de pedir confirmación. | Baja / menor | Documentado. [Ficha con pasos y evidencia](evaluacion-usabilidad.md#ux-002--la-restricción-de-borrado-se-comunica-después-de-confirmar). |

Para verificar una corrección, registrar código, encargado, commit, fecha, equipo y software, sistema operativo, navegador y resolución, datos de prueba, precondiciones, pasos, resultado esperado y obtenido, prioridad, severidad, estado y evidencia. El entorno original de ambos hallazgos figura en la [evaluación experta](evaluacion-usabilidad.md#2-entorno-y-datos).

### C. Lista de chequeo del recorrido experto

| Criterio | Comprobación disponible |
| --- | --- |
| Claridad de navegación | Entrada al panel, Biblioteca y filtro de Auditoría en UX-T01, UX-T02 y UX-T13. |
| Visibilidad del resultado | Mensajes de registro y cambios de disponibilidad en UX-T04 a UX-T08. |
| Prevención de errores | Campo obligatorio en UX-T11 y aviso tardío de restricción en UX-T10. |
| Adaptación al ancho | Selector y tabla en UX-03 y UX-05. Véase UX-001. |

Los resultados detallados y los archivos de cada captura están enlazados en la [evaluación experta](evaluacion-usabilidad.md#5-evidencias-visuales).
