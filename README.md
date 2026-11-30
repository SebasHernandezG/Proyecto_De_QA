# Aseguramiento de calidad | Biblioteca Universitaria

Proyecto académico del curso **ISW-622 Pruebas de Software**, III cuatrimestre de 2026, grupo **SC-02**, Universidad Técnica Nacional.

**Integrantes:** Laura Martínez y Jefry Hernández.

## Propósito

Planificar, ejecutar y documentar un ciclo de pruebas sobre una aplicación web de biblioteca universitaria. El trabajo comprende pruebas unitarias, funcionales, de regresión, de seguridad y de usabilidad. Los resultados se registrarán con evidencias y defectos; una prueba se considera aprobada solo después de ejecutarla y comprobar su resultado.

## Procedencia del sistema

La aplicación fue facilitada por la universidad para este proyecto. Su código original proviene de [dr47988-ops/biblioteca-universitaria](https://github.com/dr47988-ops/biblioteca-universitaria). Este repositorio reúne una copia de trabajo del sistema y la documentación de QA elaborada por el equipo. La autoría del código original corresponde a sus autores; los cambios y pruebas posteriores se identificarán en el historial Git.

## Contenido

- `src/`, `public/` y `server.js`: aplicación Node.js y Express.
- `database/`: estructura y datos de ejemplo de PostgreSQL.
- `tests/`: pruebas automatizadas con Jest y Supertest incluidas con el sistema y las que se incorporen durante el proyecto.
- `docs/qa/`: plan, casos, registro de ejecución, defectos e informe de resultados.
- `evidencias/`: capturas y salidas que respalden los resultados.
- `documento tecnico/`: documentación técnica facilitada con la aplicación.

## Preparación local

1. Instalar Node.js y PostgreSQL.
2. Ejecutar `npm ci`.
3. Copiar `.env.example` a `.env` y configurar una base PostgreSQL de pruebas y `SESSION_SECRET`. Para una base local sin TLS, establecer `DB_SSL=false`; esta opción solo se admite en `localhost` fuera de producción. No subir `.env` ni credenciales.
4. Ejecutar, en orden, los archivos `database/01_estructura_inicial.sql` a `database/05_auditoria.sql`.
5. Iniciar con `npm start` y abrir `http://localhost:3000`.
6. Ejecutar las pruebas automatizadas con `npm test`.

El archivo [docs/qa/README.md](docs/qa/README.md) describe cómo se registrarán los resultados. Las instrucciones funcionales originales se pueden consultar en el [repositorio de procedencia](https://github.com/dr47988-ops/biblioteca-universitaria).
