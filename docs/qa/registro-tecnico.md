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
