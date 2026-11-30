# Casos de prueba de Biblioteca Universitaria

## Ficha común

- **Entorno E1.** Windows, Node.js 26.7.0, npm 11.19.0, Jest. Sin navegador, resolución ni base de datos.
- **Entorno E2.** Windows, Node.js 26.7.0, npm 11.19.0, PostgreSQL 16 en Docker, aplicación local, navegador Chromium de escritorio a 1440 × 900. Para suites HTTP usar Jest y Supertest sin navegador. Las versiones y la resolución propuestas se confirman al registrar la ejecución.
- **Entorno E3.** Aplicación local y base aislada como E2, Chromium con viewport móvil de 390 × 844 propuesto para la repetición. La configuración histórica se documenta en la [evaluación experta](evaluacion-usabilidad.md).
- **Encargados propuestos.** Jefry para E1 y E2. Laura para E3. Registrar el ejecutor efectivo.
- **Datos.** Utilizar cuentas y registros ficticios. Preparar el esquema y las cuentas según el [registro técnico](registro-tecnico.md). Restaurar los datos entre casos que escriben, salvo cuando el caso exige una secuencia.
- **Éxito y fracaso.** Aprobar si se cumplen todos los resultados esperados. Marcar fallido cuando se observe una diferencia. Registrar bloqueo si falta una precondición. Las evidencias históricas citadas no acreditan automáticamente la ejecución de un caso nuevo.

## Unitarias y funcionales

| Código y módulo | Entorno y prioridad | Descripción y precondiciones | Pasos | Resultado esperado |
| --- | --- | --- | --- | --- |
| UNI-01 Validación de entradas | E1 · Alta | Suite `validacion.unit.test.js` y dependencias instaladas. | 1. Ejecutar `npx jest tests/validacion.unit.test.js --runInBand --reporters=default`. 2. Guardar el resumen. | Las 23 pruebas de texto, identificadores y listas pasan. Línea base en [EV-001](../../evidencias/EV-001-validacion-unitaria.txt). |
| FUN-01 Acceso | E2 · Alta | Cuenta ficticia activa y ventana sin sesión. | 1. Abrir Inicio. 2. Enviar credenciales válidas. 3. Abrir una vista permitida para el rol. | La cuenta inicia sesión y puede acceder a la vista. |
| FUN-02 Catálogo | E2 · Media | Usuario con consulta y dos libros con títulos distinguibles. | 1. Abrir Catálogo. 2. Buscar una palabra exclusiva de un título. 3. Borrar el filtro y buscar otra vez. | La búsqueda devuelve el libro coincidente. Al limpiar se muestran de nuevo ambos registros. |
| FUN-03 Catálogo | E2 · Alta | Usuario con permisos de creación, edición y borrado. ISBN ficticio libre. | 1. Agregar un libro con existencias y ubicación. 2. Buscarlo tras recargar. 3. Cambiar la ubicación y guardar. 4. Eliminar el libro descartable sin historial. | El alta y la edición persisten. Tras borrar, el ISBN deja de aparecer. |
| FUN-04 Socios | E2 · Alta | Usuario con permiso de creación y carné ficticio libre. | 1. Completar carné, nombre y correo ficticios válidos. 2. Registrar. 3. Consultar el selector de socios en el formulario de préstamo. | El socio se registra y queda disponible para el préstamo. |
| FUN-05 Préstamos | E2 · Alta | Usuario autorizado, socio de prueba y libro con una unidad disponible. | 1. Elegir socio y libro. 2. Registrar préstamo. 3. Consultar préstamos activos y catálogo. | Se crea un préstamo activo para el par seleccionado. El libro queda con cero unidades. |
| FUN-06 Préstamos sin existencias | E2 · Alta | Usuario autorizado y libro con cero unidades. | 1. Abrir Registrar préstamo. 2. Revisar la lista de libros disponibles. 3. Consultar catálogo y préstamos activos. | El libro sin existencias no se ofrece para préstamo. Su saldo y sus préstamos activos permanecen iguales. |
| FUN-07 Devoluciones | E2 · Alta | Usuario con permiso de edición y préstamo activo sin devolver. | 1. Anotar la disponibilidad del libro. 2. Registrar la devolución. 3. Recargar y revisar activos y catálogo. | El préstamo sale de la lista de activos y la disponibilidad aumenta en una unidad. |
| FUN-08 Reporte de vencidos | E2 · Media | Usuario con permiso de reportes y tres préstamos ficticios, uno vencido activo, uno vigente y uno devuelto. | 1. Abrir el reporte. 2. Pulsar Actualizar reporte. 3. Comparar las filas con los tres préstamos. | Aparece el préstamo vencido activo con días de atraso positivos. Los otros dos quedan fuera. |
| FUN-09 Administración | E2 · Alta | SuperAdmin y usuario de prueba editable. | 1. Buscar el usuario en Gestión de usuarios. 2. Editar un campo permitido y guardar. 3. Recargar y volver a buscarlo. | El usuario conserva el cambio después de recargar. |
| FUN-10 Roles | E2 · Alta | SuperAdmin y nombre libre para un rol de prueba. | 1. Crear el rol con un permiso disponible. 2. Recargar. 3. Abrir el rol y comprobar el permiso guardado. | El rol figura en la lista y conserva el permiso asignado. |
| FUN-11 Auditoría | E2 · Alta | SuperAdmin y un inicio de sesión controlado de una cuenta ficticia. | 1. Iniciar sesión con la cuenta ficticia. 2. Desde una sesión SuperAdmin abrir Auditoría. 3. Localizar el evento por fecha y tipo. | El evento de acceso figura con el tipo, la cuenta y la fecha correspondientes. |

## Regresión, seguridad y usabilidad

| Código y módulo | Entorno y prioridad | Descripción y precondiciones | Pasos | Resultado esperado |
| --- | --- | --- | --- | --- |
| REG-01 Acceso y circulación | E2 · Alta | Versión candidata y datos limpios. | 1. Ejecutar FUN-01 y FUN-05. 2. Ejecutar FUN-07 con el préstamo generado. 3. Repetir los casos vinculados a los defectos corregidos. | Los recorridos críticos siguen operativos y el saldo final coincide con el inicial. Cada corrección cumple el resultado esperado de su caso. |
| REG-02 Suite completa | E2 · Alta | Versión candidata y cuentas ficticias SuperAdmin, Auditor y Bibliotecario configuradas. | 1. Ejecutar `npm test -- --reporters=default`. 2. Comparar suites y omisiones con [EV-003](../../evidencias/EV-003-suite-completa.txt). 3. Registrar cambios documentados de cobertura. | Todas las suites previstas aprueban sin omisiones. La línea base es de 6 suites y 113 pruebas. |
| SEG-01 Permisos del catálogo | E2 · Alta | Cuenta Auditor y libro ficticio disponible para consulta. | 1. Iniciar sesión. 2. Buscar el libro. 3. Revisar los controles disponibles en Catálogo. | El Auditor puede leer el catálogo. Los controles de creación, edición y eliminación no aparecen. |
| SEG-02 Fin de sesión | E2 · Alta | Cuenta ficticia en una vista autenticada. | 1. Cerrar sesión desde el control de la aplicación. 2. Volver a abrir la vista autenticada. | La aplicación requiere autenticación y no muestra datos protegidos. |
| USA-01 Acceso móvil | E3 · Alta | Cuenta ficticia y lista de chequeo experta. | 1. Abrir Inicio. 2. Revisar etiquetas y controles. 3. Completar el flujo de acceso y registrar el estado visible. | Los controles tienen etiquetas visibles, permiten completar el acceso y presentan retroalimentación. Referencia [UX-01 a UX-02](evaluacion-usabilidad.md). |
| USA-02 Catálogo y auditoría móvil | E3 · Alta | SuperAdmin, libro visible y al menos un evento de auditoría. | 1. Buscar el libro. 2. Abrir Auditoría. 3. Revisar el acceso a filtros, filas y acciones disponibles. | La búsqueda y la consulta se pueden completar. Registrar cualquier desplazamiento horizontal necesario y si impide el recorrido. Referencia [UX-03 a UX-05](evaluacion-usabilidad.md). |

## Registro de ejecución

Por cada ejecución guardar código de caso, fecha, commit, ejecutor, entorno efectivo, datos ficticios de referencia, resultado real, estado, enlace a evidencia y defecto asociado cuando aplique. Para defectos conservar pasos, resultado esperado y obtenido, prioridad, severidad y estado. Consultar el [plan](plan-pruebas.md) para calcular la aprobación por tipo.

La verificación final de la versión `d645ad5` está documentada en [EV-004](../../evidencias/EV-004-recorridos-finales.txt) para los recorridos de navegador y en [EV-005](../../evidencias/EV-005-regresion-final.txt) para la suite de regresión que incluye UNI-01.
