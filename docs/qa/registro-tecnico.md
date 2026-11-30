# Registro técnico inicial

Fecha: 29 de noviembre de 2026. Sistema bajo prueba: Biblioteca Universitaria. Entorno: Windows, Node.js 26.7.0, npm 11.19.0.

## Ejecución EV-001

- Objetivo: comprobar las reglas de validación de texto, identificadores y listas de identificadores sin depender de la base de datos.
- Comando: `npx jest tests/validacion.unit.test.js --runInBand --reporters=default`.
- Resultado observado: 1 suite aprobada, 23 pruebas aprobadas, 0 fallidas.
- Evidencia: [EV-001-validacion-unitaria.txt](../../evidencias/EV-001-validacion-unitaria.txt).

## Pendiente para pruebas integradas

La aplicación requiere `DATABASE_URL` y una conexión PostgreSQL con SSL configurado mediante el certificado incluido. Aún no hay un archivo `.env` configurado en esta copia de trabajo. Por eso las pruebas que consultan la base de datos no se han ejecutado ni se les asigna resultado. Antes de ejecutarlas se preparará una base separada de los datos reales y se registrará el commit probado.
