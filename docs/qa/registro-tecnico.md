# Registro técnico inicial

Fecha: 29 de noviembre de 2026. Sistema bajo prueba: Biblioteca Universitaria. Entorno: Windows, Node.js 26.7.0, npm 11.19.0.

## Ejecución EV-001

- Objetivo: comprobar las reglas de validación de texto, identificadores y listas de identificadores sin depender de la base de datos.
- Comando: `npx jest tests/validacion.unit.test.js --runInBand --reporters=default`.
- Resultado observado: 1 suite aprobada, 23 pruebas aprobadas, 0 fallidas.
- Evidencia: [EV-001-validacion-unitaria.txt](../../evidencias/EV-001-validacion-unitaria.txt).

## Entorno de integración

Se preparó una base PostgreSQL 16 aislada en Docker (`qa-biblioteca-sc02-db`) y se aplicaron, en orden, los cinco scripts SQL de `database/`. La conexión y las credenciales de prueba se guardan únicamente en el `.env` local, ignorado por Git. La aplicación admite `DB_SSL=false` solo para una conexión local fuera de producción; el comportamiento predeterminado conserva la validación del certificado TLS.

## Ejecución EV-002

- Comando: `npm test -- --reporters=default`.
- Resultado observado: 6 suites aprobadas, 92 pruebas aprobadas y 21 omitidas por falta de cuentas opcionales de prueba.
- Evidencia: [EV-002-suite-integrada.txt](../../evidencias/EV-002-suite-integrada.txt).

## Ejecución EV-003

Se crearon tres cuentas ficticias locales con los roles SuperAdmin, Auditor y Bibliotecario para habilitar los 21 casos omitidos. Las credenciales permanecen fuera de Git.

- Comando: `npm test -- --reporters=default`.
- Resultado observado: 6 suites aprobadas, **113 pruebas aprobadas, 0 fallidas y 0 omitidas**.
- Evidencia: [EV-003-suite-completa.txt](../../evidencias/EV-003-suite-completa.txt).

Las suites originales del sistema cubren principalmente seguridad, acceso y sesión. La ejecución aprobada todavía no sustituye la documentación de casos funcionales ni de regresión. La evaluación experta de usabilidad está registrada por separado en [evaluacion-usabilidad.md](evaluacion-usabilidad.md).

## Verificación final del 30 de noviembre de 2026

- Versión evaluada: `d645ad5`. Entorno: Windows, Node.js 26.13.0, npm 11.20.0 y PostgreSQL 18 local aislado. Se usó una base para el navegador y otra recién inicializada para la suite. Ambas recibieron los cinco scripts SQL y cuentas ficticias SuperAdmin, Auditor y Bibliotecario.
- [EV-004, recorridos en navegador](../../evidencias/EV-004-recorridos-finales.txt). Edge 158.0.4370.45 basado en Chromium, con 1440 × 900 para escritorio y 390 × 844 para móvil. Aprobaron FUN-01 a FUN-11, REG-01, SEG-01 y SEG-02, USA-01 y USA-02, más la verificación de UX-001 y UX-002. Para FUN-08 se prepararon tres préstamos con fechas relativas al día de ejecución: activo vencido, activo vigente y devuelto que había vencido.
- [EV-005, regresión de la suite](../../evidencias/EV-005-regresion-final.txt). Comando `npm test -- --reporters=default`. Aprobaron 6 de 6 suites y 113 de 113 pruebas, sin fallos ni omisiones. EV-005 y EV-003 corresponden a corridas independientes del mismo conjunto de casos.

El [informe de cierre](informe-pruebas.md) compara estos resultados con los criterios del plan.
