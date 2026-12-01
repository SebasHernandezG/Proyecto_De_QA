# Plan de pruebas de Biblioteca Universitaria

**Universidad Técnica Nacional**  
Ingeniería en Software · ISW-622 Pruebas de Software  
III cuatrimestre de 2026 · Grupo SC-02  
Equipo de QA: Laura Martínez y Jefry Hernández  
Ciclo de entrega: 5 de diciembre de 2026

## Tabla de contenidos

1. [Introducción](#introducción)
2. [Estrategia de pruebas](#estrategia-de-pruebas)
3. [Calendario](#calendario)
4. [Riesgos](#riesgos)
5. [Criterios de aprobación](#criterios-de-aprobación)

## Introducción

**Objetivo del sistema.** Administrar el catálogo, los socios y la circulación de libros de una biblioteca universitaria, con acceso por roles y registro de auditoría.

**Propósito.** Organizar el ciclo de QA, definir qué probar y establecer cómo documentar resultados, gestionar defectos y decidir si se cumple el nivel de calidad previsto.

**Alcance.** Acceso y sesión, administración de usuarios y roles, catálogo, registro de socios, préstamos, devoluciones, reporte de vencidos y consulta de auditoría. Las pruebas se ejecutan sobre código versionado, en un entorno aislado y con datos ficticios. Quedan fuera las pruebas de carga, el despliegue a producción y la investigación con participantes humanos.

## Estrategia de pruebas

| Responsabilidad propuesta | Actividades |
| --- | --- |
| Laura Martínez, planificación y documentación | Mantener el plan y los casos, preparar las listas de chequeo y revisar la trazabilidad. |
| Jefry Hernández, ejecución técnica y entorno | Preparar la base aislada, ejecutar las suites, conservar salidas y registrar defectos. |
| Equipo de QA | Revisar resultados y severidad, verificar correcciones y acordar la evaluación del ciclo. |

Los datos de contacto y la designación formal de la coordinación se completan en la copia privada de entrega.

| Tipo | Enfoque | Herramientas y evidencia |
| --- | --- | --- |
| Unitaria | Validar reglas de texto e identificadores sin base de datos. | Node.js y Jest. Salida de la suite y revisión de reglas. |
| Funcional | Verificar los recorridos de acceso, catálogo, socios, préstamos, devoluciones, reportes y administración. | Navegador de escritorio, PostgreSQL 16 y Supertest para los flujos automatizados. Registro por caso. |
| Regresión | Repetir los flujos críticos y el caso asociado a cada corrección antes de aprobarla. | Jest, Supertest y casos manuales vinculados a la versión y al defecto. |
| Seguridad | Comprobar restricciones por rol, controles de sesión, protección de operaciones y auditoría en el entorno local. | Suites de seguridad existentes, cuentas ficticias y registros de auditoría. |
| Usabilidad | Evaluación experta de los recorridos móviles con lista de chequeo y capturas. | Navegador con viewport móvil y [evaluación experta](evaluacion-usabilidad.md). |

**Entorno.** Windows, Node.js y npm según el [registro técnico](registro-tecnico.md), PostgreSQL 16 en Docker, esquema inicializado con los cinco scripts SQL y configuración local según el [README](../../README.md#preparación-local). Se requiere un equipo capaz de ejecutar Docker y el navegador a la vez. Registrar versiones y resolución efectivas con cada ejecución.

**Entregables.** Plan, [casos de prueba](casos-prueba.md), registro de ejecución, evidencias, registro de defectos e informe. Por ejecución, guardar fecha, commit, responsable, entorno, resultado real, estado y enlace a evidencia. Por defecto, documentar caso asociado, resultado esperado y obtenido, entorno, prioridad, severidad, evidencia, estado y verificación de la corrección.

## Calendario

| Fecha | Actividad |
| --- | --- |
| 29 de noviembre | Línea base automatizada ya registrada en EV-001, EV-002 y EV-003. |
| 30 de noviembre | Revisión del plan, casos, datos y disponibilidad del entorno. Estimación de 2 horas. |
| 1–2 de diciembre | Ventana propuesta para ejecutar en una copia local de la versión bajo prueba. Estimación de 4 horas para flujos funcionales y 2 para pruebas automatizadas y revisión experta. |
| 3–4 de diciembre | Verificación de correcciones disponibles, repetición de casos afectados y consolidación del informe. Estimación de 3 horas. |
| 5 de diciembre | Entrega y defensa según la guía del curso. |

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Base de datos o cuentas de prueba indisponibles | Confirmar arranque, scripts y roles antes de la ventana. Registrar casos bloqueados y reprogramar. |
| Casos que comparten datos o modifican existencias | Usar un conjunto descartable por corrida. Restaurar el estado entre casos y usar identificadores únicos. |
| Resultados de versiones distintas | Registrar el commit de cada corrida y repetir los casos afectados tras cambios. |
| Fuga de contactos, credenciales o datos reales | Usar cuentas y datos ficticios, guardar secretos en `.env` local y revisar capturas antes de publicar. |
| Cobertura funcional incompleta | Complementar la suite existente con casos manuales y priorizar acceso, préstamos, devoluciones y permisos. |

## Criterios de aprobación

Umbrales propuestos para este ciclo. Calcular por tipo `aprobados / casos planificados aplicables × 100` para la versión de cierre. Un caso fallido, omitido, bloqueado o pendiente aporta cero aprobaciones. Documentar cualquier exclusión justificada del alcance antes de calcular. Sin casos aplicables, registrar el tipo como no evaluado.

| Tipo | Mínimo | Condición adicional |
| --- | ---: | --- |
| Unitaria | 100 % | Suite de validación completa. |
| Funcional | 90 % | Todos los casos de prioridad alta aprobados. |
| Regresión | 100 % | Casos críticos y casos asociados a correcciones ejecutados sobre la versión de cierre. |
| Seguridad | 100 % | Suites previstas sin omisiones y sin defectos críticos o altos abiertos. |
| Usabilidad | 80 % | Medir cumplimiento por ítem observable de la lista de chequeo. Ningún bloqueo de una tarea crítica. |

EV-001, EV-002 y EV-003 establecieron la línea base con distintos alcances. En la verificación final, [EV-004](../../evidencias/EV-004-recorridos-finales.txt) registró los 11 casos funcionales aprobados, la repetición del flujo crítico y la comprobación de las dos correcciones de usabilidad. [EV-005](../../evidencias/EV-005-regresion-final.txt) registró las 6 suites y las 113 pruebas automatizadas aprobadas, sin fallos ni omisiones. Los resultados y su comparación con los criterios de aprobación están en el [informe final](informe-pruebas.md).
