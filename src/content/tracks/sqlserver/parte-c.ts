import type { Lesson } from "../../types";

/**
 * SQL Server, parte C: concurrencia y producción.
 * Plan: docs/curriculum/sqlserver.md
 */
const lessons: Lesson[] = [
  {
    slug: "sqlserver-aislamiento-y-rcsi",
    title: "Niveles de aislamiento: qué ve cada transacción",
    summary: "Lecturas sucias, fantasmas y actualizaciones perdidas; los niveles de aislamiento de SQL Server, RCSI, SNAPSHOT y concurrencia optimista.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 10,
    module: "Muchos usuarios a la vez",
    objective: "elegir un nivel de aislamiento para un caso concreto y evitar actualizaciones perdidas con operaciones atómicas o rowversion.",
    blocks: [
      {
        type: "p",
        text: "A las 18:00 el gerente corre el reporte de ventas del día mientras veinte cajas siguen cobrando. El reporte queda esperando a que las cajas terminen, o al revés. Y alguien propone la «solución mágica»: agregar `WITH (NOLOCK)` a todas las consultas.",
      },
      {
        type: "term",
        term: "Bloqueo (lock)",
        definition: "una marca que pone SQL Server sobre una fila, página o tabla mientras la usa, para que otra sesión no la cambie de una forma incompatible al mismo tiempo.",
      },
      {
        type: "term",
        term: "Nivel de aislamiento",
        definition: "la regla que decide qué ve una transacción de los cambios que otras están haciendo al mismo tiempo, y cuánto se bloquean entre sí.",
      },
      { type: "h2", text: "Qué puede salir mal" },
      {
        type: "list",
        items: [
          "**Lectura sucia:** lees un cambio que otra transacción todavía no confirmó y que quizá deshaga.",
          "**Lectura no repetible:** lees una fila dos veces y su valor cambió entre medio.",
          "**Fantasmas:** repites una consulta y aparecen filas nuevas que antes no estaban.",
          "**Actualización perdida:** dos sesiones leen el mismo dato, calculan y escriben; la segunda pisa a la primera.",
        ],
      },
      {
        type: "check",
        question: "Un reporte con `NOLOCK` muestra una venta de 50.000 que segundos después desaparece, porque la caja hizo ROLLBACK. ¿Qué fenómeno es?",
        options: ["Fantasma", "Lectura sucia", "Actualización perdida"],
        answer: 1,
        explanation: "El reporte leyó un cambio sin confirmar que después se deshizo: eso es una lectura sucia. `NOLOCK` las permite, y además puede leer filas dos veces o saltearlas.",
      },
      { type: "h2", text: "Los niveles de SQL Server" },
      {
        type: "compare",
        caption: "De más permisivo a más estricto, más el nivel con versiones",
        columns: ["Qué evita", "Precio"],
        rows: [
          { label: "READ UNCOMMITTED (NOLOCK)", values: ["Nada", "Datos sucios, duplicados o faltantes"] },
          { label: "READ COMMITTED (por defecto)", values: ["Lecturas sucias", "Lectores y escritores se esperan entre sí"] },
          { label: "REPEATABLE READ", values: ["Además, lecturas no repetibles", "Más bloqueos que duran toda la transacción"] },
          { label: "SERIALIZABLE", values: ["Además, fantasmas", "Es el que más bloquea"] },
          { label: "SNAPSHOT", values: ["Todo lo anterior, con una foto consistente", "Usa espacio para versiones; puede dar conflictos al escribir"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`NOLOCK` no es una optimización inocente. Además de lecturas sucias, puede devolver la misma fila dos veces o saltear filas mientras la tabla se reorganiza. En un reporte de dinero eso significa números que no existen.",
      },
      { type: "h2", text: "Versiones de filas: RCSI y SNAPSHOT" },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina un pizarrón donde alguien está escribiendo. En lugar de esperar a que termine, miras una foto del pizarrón tomada en el último momento en que estaba «terminado». Eso hace el versionado de filas: lees la última versión confirmada sin frenar a quien escribe.",
      },
      {
        type: "term",
        term: "RCSI",
        definition: "Read Committed Snapshot Isolation: una opción de la base que hace que `READ COMMITTED` lea la última versión confirmada de cada fila en lugar de esperar a los escritores.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Lectores y escritores dejan de bloquearse (cierra las demás conexiones a la base)
ALTER DATABASE Tienda SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;

-- Permitir SNAPSHOT para reportes de varias consultas
ALTER DATABASE Tienda SET ALLOW_SNAPSHOT_ISOLATION ON;

SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
BEGIN TRANSACTION;
    SELECT SUM(Total) FROM dbo.Pedidos WHERE CreadoEnUtc >= '2026-12-01';
    SELECT COUNT(*)   FROM dbo.LineasPedido;   -- ve el mismo instante
COMMIT TRANSACTION;`,
      },
      {
        type: "p",
        text: "Con RCSI, cada instrucción ve los datos confirmados al momento de empezar. Con SNAPSHOT, toda la transacción ve el mismo instante, ideal para un reporte de varias consultas. Las versiones viejas se guardan en tempdb (o en la propia base si activas Accelerated Database Recovery), así que tempdb trabaja más. Azure SQL Database trae RCSI activado por defecto.",
      },
      { type: "h2", text: "La actualización perdida" },
      {
        type: "p",
        text: "Ningún nivel basado en versiones te salva de esto: dos cajas leen stock 5, cada una vende uno y las dos escriben 4. Debería quedar 3. La solución es que la base haga el cálculo en el momento de escribir, o detectar que alguien cambió la fila desde que la leíste.",
      },
      {
        type: "term",
        term: "rowversion",
        definition: "un tipo de columna que SQL Server cambia solo cada vez que la fila se modifica. Sirve para saber si alguien la tocó desde que la leíste.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- 1) Operación atómica: la base resta sobre el valor actual
UPDATE dbo.Productos SET Stock = Stock - 1
WHERE ProductoId = @id AND Stock >= 1;

-- 2) Concurrencia optimista: solo guarda si nadie cambió la fila
UPDATE dbo.Productos SET Precio = @nuevoPrecio
WHERE ProductoId = @id AND Version = @versionLeida;   -- Version es rowversion
IF @@ROWCOUNT = 0
    THROW 50409, N'Otra persona modificó el producto; recarga e intenta de nuevo', 1;`,
      },
      {
        type: "check",
        question: "La app lee el stock (5), resta 1 en el código y hace `UPDATE ... SET Stock = 4`. Con muchas cajas a la vez, el stock no cuadra. ¿Qué cambio lo arregla de forma más simple?",
        options: [
          "Agregar `WITH (NOLOCK)` a la lectura, para que ninguna caja tenga que esperar a otra al leer el stock.",
          "Hacer la resta en la base: `SET Stock = Stock - 1 WHERE ProductoId = @id AND Stock >= 1`.",
          "Activar RCSI, para que cada caja lea una versión confirmada del stock y el cálculo en la app no se pise.",
        ],
        answer: 1,
        explanation: "La operación atómica calcula sobre el valor actual en el momento de escribir y además impide vender sin stock. NOLOCK y RCSI cambian lo que se lee, pero no evitan que dos sesiones escriban un valor calculado con datos viejos.",
      },
      {
        type: "try",
        prompt: "Dos administradores abren el mismo producto en un panel web. Uno cambia el precio y guarda; el otro, que tenía la pantalla abierta desde antes, cambia la descripción y guarda. ¿Qué pasa sin control y cómo lo evitarías?",
        answer: "Sin control, el segundo guarda la fila completa con el precio viejo que tenía en pantalla y borra el cambio del primero. Con una columna `rowversion`, el segundo UPDATE incluye `AND Version = @versionLeida`, afecta 0 filas y la app le pide recargar. Entity Framework Core implementa este mismo patrón con un token de concurrencia.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Aunque elijas bien el nivel, a veces las sesiones se quedan esperando unas a otras, o se traban para siempre. En la próxima lección vas a ver cómo encontrar quién bloquea a quién y qué hacer con los deadlocks.",
      },
    ],
    keyTakeaways: [
      "READ COMMITTED es el nivel por defecto; con RCSI, lectores y escritores no se bloquean.",
      "SNAPSHOT da a toda una transacción una foto consistente, ideal para reportes.",
      "`NOLOCK` puede devolver datos sin confirmar, duplicados o faltantes.",
      "Contra la actualización perdida: operaciones atómicas o concurrencia optimista con `rowversion`.",
    ],
  },
  {
    slug: "sqlserver-bloqueos-y-deadlocks",
    title: "Bloqueos y deadlocks: cuando las sesiones se esperan",
    summary: "Modos de bloqueo, cómo encontrar la sesión que bloquea a las demás, escalamiento de bloqueos y cómo prevenir y reintentar deadlocks.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 10,
    module: "Muchos usuarios a la vez",
    objective: "encontrar con una consulta la sesión que encabeza una cadena de bloqueos y aplicar las reglas que previenen y manejan los deadlocks.",
    blocks: [
      {
        type: "p",
        text: "Son las 11:00 y nadie puede cobrar. El servidor usa 5 % de CPU y el disco está tranquilo, pero todas las consultas están quietas. No falta potencia: las sesiones están esperando que otra libere algo.",
      },
      {
        type: "term",
        term: "Bloqueo en cadena",
        definition: "cuando una sesión retiene un bloqueo y otras quedan esperando detrás de ella, y otras detrás de esas, como una fila que no avanza.",
      },
      {
        type: "term",
        term: "Deadlock",
        definition: "cuando dos sesiones se esperan mutuamente y ninguna puede avanzar. SQL Server lo detecta y cancela a una de ellas.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un bloqueo en cadena es una fila de autos detrás de uno que se quedó parado en un carril: todos esperan, pero si ese auto arranca, la fila avanza. Un deadlock son dos autos enfrentados en una calle de un solo carril: ninguno puede pasar hasta que uno retroceda.",
      },
      { type: "h2", text: "Los modos de bloqueo" },
      {
        type: "compare",
        caption: "Los tres modos que más vas a ver",
        columns: ["Para qué se toma", "Convive con"],
        rows: [
          { label: "S (compartido)", values: ["Leer", "Otros S"] },
          { label: "U (actualización)", values: ["Buscar la fila que vas a modificar", "Lectores S, pero no otro U"] },
          { label: "X (exclusivo)", values: ["Escribir", "Nadie (salvo lectores con versiones de filas)"] },
        ],
      },
      {
        type: "p",
        text: "SQL Server bloquea lo más chico que puede, normalmente filas. Pero cuando una sola instrucción acumula miles de bloqueos sobre la misma tabla (el umbral ronda los 5.000), intenta reemplazarlos por un único bloqueo de la tabla entera para ahorrar memoria. Eso se llama **escalamiento de bloqueos**, y frena a todos los demás. Es una de las razones para borrar o actualizar en lotes.",
      },
      { type: "h2", text: "Encontrar a quién bloquea" },
      {
        type: "code",
        lang: "sql",
        code: `-- ¿Quién espera y a quién?
SELECT r.session_id, r.blocking_session_id, r.wait_type,
       r.wait_time / 1000.0 AS espera_seg, t.text AS consulta
FROM sys.dm_exec_requests AS r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) AS t
WHERE r.blocking_session_id <> 0;

-- Sesiones con transacciones abiertas (la cabeza suele estar aquí)
SELECT session_id, status, open_transaction_count, program_name, last_request_end_time
FROM sys.dm_exec_sessions
WHERE open_transaction_count > 0;`,
        caption: "Las vistas sys.dm_* (DMV) muestran el estado interno del motor en tiempo real.",
      },
      {
        type: "p",
        text: "Sigue la columna `blocking_session_id` hasta llegar a una sesión que no espera a nadie: esa es la cabeza. Un patrón muy común: está en estado `sleeping` con una transacción abierta. Es una app que hizo un cambio, tuvo un error y nunca hizo COMMIT ni ROLLBACK, y la conexión quedó viva en el pool.",
      },
      {
        type: "check",
        question: "La cabeza de la cadena es la sesión 87: estado `sleeping`, `open_transaction_count = 1`, su última consulta terminó hace 25 minutos. ¿Qué significa?",
        options: [
          "Que la sesión 87 está ejecutando una consulta muy lenta que lleva 25 minutos sin terminar.",
          "Que una app abrió una transacción, hizo un cambio y nunca la cerró; sus bloqueos siguen tomados.",
          "Que el servidor necesita más CPU, porque la sesión 87 quedó dormida esperando un núcleo libre.",
        ],
        answer: 1,
        explanation: "`sleeping` significa que no ejecuta nada ahora mismo, pero la transacción abierta conserva sus bloqueos. Hay que buscar en esa app el camino de error que no cierra la transacción (y usar `SET XACT_ABORT ON`).",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cortar la sesión con `KILL 87` deshace su transacción, y ese ROLLBACK puede tardar tanto como el trabajo que hizo. Úsalo cuando entiendas qué estaba haciendo y qué se pierde, y después arregla la causa en la app.",
      },
      { type: "h2", text: "Deadlocks" },
      {
        type: "p",
        text: "La sesión A tiene la fila 1 y quiere la 2; la B tiene la 2 y quiere la 1. SQL Server detecta el ciclo en segundos, elige una **víctima** (normalmente la más barata de deshacer), la cancela con el error **1205** y deja seguir a la otra. Los deadlocks recientes ya quedan registrados en la sesión de eventos `system_health`.",
      },
      {
        type: "list",
        items: [
          "Accede a las tablas **siempre en el mismo orden** en todos los procedimientos.",
          "Mantén las transacciones cortas y con buenos índices: menos filas tocadas, menos bloqueos.",
          "Activa RCSI para eliminar los deadlocks entre lectores y escritores.",
          "Reintenta en la app ante el error 1205: es transitorio por definición.",
        ],
      },
      {
        type: "code",
        lang: "csharp",
        code: `// Reintento ante deadlock con Microsoft.Data.SqlClient
for (var intento = 1; ; intento++)
{
    try { await TransferirAsync(origen, destino, monto); break; }
    catch (SqlException ex) when (ex.Number == 1205 && intento < 3)
    {
        await Task.Delay(TimeSpan.FromMilliseconds(100 * intento));
    }
}`,
        caption: "Al tercer intento fallido, el error sube normalmente a quien llamó.",
      },
      {
        type: "check",
        question: "El procedimiento A actualiza `Cuentas` y después `Movimientos`. El B actualiza `Movimientos` y después `Cuentas`. Hay deadlocks varias veces por día. ¿Cuál es la mejor corrección?",
        options: [
          "Agregar `NOLOCK` a los dos, para que ninguno tenga que esperar los bloqueos del otro al actualizar.",
          "Cambiar B para que también actualice primero `Cuentas` y después `Movimientos`.",
          "Aumentar el tiempo de espera de la conexión, para que el procedimiento que pierde tenga tiempo de terminar.",
        ],
        answer: 1,
        explanation: "Con el mismo orden, la segunda sesión espera a la primera en lugar de formar un ciclo. `NOLOCK` no aplica a escrituras y un timeout más largo no rompe el ciclo: SQL Server igual elegiría una víctima.",
      },
      {
        type: "try",
        prompt: "Tu equipo sufre bloqueos largos de madrugada, pero cuando alguien se conecta a mirar ya pasaron. ¿Cómo conseguirías evidencia?",
        answer: "Configura el umbral `blocked process threshold` (por ejemplo, 10 segundos) y captura el evento `blocked_process_report` con Extended Events. Así queda registrado quién bloqueó a quién aunque nadie estuviera mirando. Para deadlocks, revisa la sesión `system_health`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes hacer que la base rinda y no se trabe. Ahora toca protegerla: en el último módulo empiezas por quién puede conectarse y qué puede hacer cada uno.",
      },
    ],
    keyTakeaways: [
      "S es para leer, U para buscar lo que vas a modificar y X para escribir.",
      "En una cadena de bloqueos, busca la cabeza: suele ser una sesión dormida con una transacción abierta.",
      "Muchos bloqueos en una instrucción pueden escalar a toda la tabla; trabaja en lotes.",
      "Contra deadlocks: mismo orden de acceso, transacciones cortas, RCSI y reintento ante el error 1205.",
    ],
  },
  {
    slug: "sqlserver-logins-usuarios-y-roles",
    title: "Quién entra y qué puede hacer: logins, usuarios y roles",
    summary: "Crea un login y un usuario para tu app, dale permisos mínimos con roles y esquemas, y conecta siempre con cifrado.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "crear la identidad de una aplicación con permisos mínimos usando login, usuario, rol propio y permisos por esquema.",
    blocks: [
      {
        type: "p",
        text: "La app de la tienda se conecta como `sa`. Un día, un formulario con un error de seguridad deja que alguien ejecute SQL propio. Con `sa` puede leer todas las bases, borrar tablas y crear su propio usuario administrador. Con los permisos justos, el daño habría sido mucho menor.",
      },
      {
        type: "term",
        term: "Login",
        definition: "la identidad que permite conectarse a la instancia: con contraseña de SQL Server, con una cuenta de Windows o con Microsoft Entra ID. Vive en `master`.",
      },
      {
        type: "term",
        term: "Usuario de base",
        definition: "la identidad dentro de una base concreta, normalmente vinculada a un login. Los permisos sobre tablas y procedimientos se dan al usuario.",
      },
      {
        type: "term",
        term: "Rol",
        definition: "un grupo de permisos con nombre. Das los permisos al rol y agregas usuarios como miembros, en lugar de dar permisos persona por persona.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El login es la credencial que te deja entrar al edificio. El usuario es tu llave de una oficina en particular. El rol es un llavero de equipo: quien lo recibe abre las mismas puertas que todos los del equipo.",
      },
      { type: "h2", text: "La identidad de tu app, paso a paso" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE LOGIN app_tienda WITH PASSWORD = N'<desde el gestor de secretos>', CHECK_POLICY = ON;

USE Tienda;
CREATE USER app_tienda FOR LOGIN app_tienda;

CREATE ROLE rol_api;
GRANT EXECUTE ON SCHEMA::ventas   TO rol_api;   -- puede ejecutar procedimientos de ventas
GRANT SELECT  ON SCHEMA::catalogo TO rol_api;   -- puede leer el catálogo
DENY  SELECT  ON OBJECT::ventas.Tarjetas TO rol_api;
ALTER ROLE rol_api ADD MEMBER app_tienda;`,
      },
      {
        type: "p",
        text: "El login deja entrar a la instancia; el usuario le da presencia en la base `Tienda`. Los permisos van al rol y por **esquema**: cualquier procedimiento nuevo de `ventas` queda cubierto sin tocar permisos. Si un procedimiento y las tablas que usa tienen el mismo dueño, alcanza con `EXECUTE`: la app no necesita permiso directo sobre las tablas.",
      },
      {
        type: "diagram",
        caption: "Del login a los permisos: cada capa limita a la siguiente.",
        layout: "nested",
        root: {
          label: "Instancia",
          sub: "login app_tienda",
          children: [
            {
              label: "Base Tienda",
              sub: "usuario app_tienda",
              children: [{ label: "Rol rol_api", sub: "EXECUTE en ventas, SELECT en catalogo", highlight: true }],
            },
          ],
        },
      },
      {
        type: "check",
        question: "El rol tiene `GRANT SELECT ON SCHEMA::ventas` y además `DENY SELECT ON OBJECT::ventas.Tarjetas`. ¿Puede leer `ventas.Tarjetas`?",
        options: [
          "Sí, porque el GRANT sobre el esquema es más amplio.",
          "No: DENY gana sobre GRANT.",
          "Depende del orden en que se ejecutaron.",
        ],
        answer: 1,
        explanation: "En SQL Server, un `DENY` siempre prevalece sobre un `GRANT`, sin importar el orden ni el nivel. `REVOKE`, en cambio, solo quita un permiso dado o negado antes.",
      },
      { type: "h2", text: "Roles que ya vienen hechos" },
      {
        type: "compare",
        caption: "Roles fijos frente a un rol propio",
        columns: ["Qué permite", "¿Para una app?"],
        rows: [
          { label: "sysadmin", values: ["Todo en la instancia", "Nunca"] },
          { label: "db_owner", values: ["Todo en la base, incluido borrarla", "Nunca"] },
          { label: "db_datareader y db_datawriter", values: ["Leer o escribir todas las tablas", "Cómodo pero amplio"] },
          { label: "Rol propio por esquema", values: ["Exactamente lo que definiste", "La opción recomendada"] },
        ],
      },
      {
        type: "check",
        question: "Una API solo necesita ejecutar los procedimientos de `ventas` y leer el catálogo. ¿Qué permisos le das?",
        options: [
          "`db_owner`, para que no falle nada si mañana la API necesita algún permiso más.",
          "Un rol propio con `EXECUTE` en el esquema `ventas` y `SELECT` en `catalogo`.",
          "`db_datareader` y `db_datawriter`, que alcanzan para ejecutar procedimientos y leer el catálogo.",
        ],
        answer: 1,
        explanation: "Es el principio de mínimo privilegio: la app recibe exactamente lo que usa. Con `db_owner` o lectura y escritura total, un error de seguridad en la app expone toda la base.",
      },
      { type: "h2", text: "Contraseñas y conexión cifrada" },
      {
        type: "p",
        text: "Siempre que puedas, evita las contraseñas: en Azure, usa Microsoft Entra ID con identidades administradas; en Windows, cuentas de dominio. Si usas un login de SQL, la contraseña sale de un gestor de secretos, nunca del código ni del repositorio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los drivers modernos, como `Microsoft.Data.SqlClient`, cifran la conexión por defecto (`Encrypt=True`) y validan el certificado del servidor. `TrustServerCertificate=True` apaga esa validación: sirve en tu contenedor local, jamás en producción.",
      },
      {
        type: "try",
        prompt: "Escribe la cadena de conexión que usaría la app en producción con el login `app_tienda` hacia la base `Tienda` del servidor `sql-prod-01`.",
        answer: "Algo como `Server=sql-prod-01;Database=Tienda;User Id=app_tienda;Password=<del gestor de secretos>;Encrypt=True;`. Sin `TrustServerCertificate=True`, y con la contraseña inyectada en tiempo de ejecución, no escrita en el archivo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Permisos mínimos limitan el daño, pero no evitan la causa más común de ataques a bases: la inyección SQL. En la próxima lección vas a ver cómo construir consultas dinámicas sin abrir esa puerta.",
      },
    ],
    keyTakeaways: [
      "Login es para entrar a la instancia; usuario es para estar en una base.",
      "Da permisos a roles propios y por esquema; la app nunca es sysadmin ni db_owner.",
      "`DENY` prevalece sobre `GRANT`.",
      "Conecta con `Encrypt=True`, valida el certificado y guarda las contraseñas en un gestor de secretos.",
    ],
  },
  {
    slug: "sqlserver-sql-dinamico-sin-inyeccion",
    title: "SQL dinámico sin inyección",
    summary: "Arma consultas con filtros opcionales usando sp_executesql con parámetros y QUOTENAME, y entiende por qué concatenar abre la puerta a ataques.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "construir una búsqueda con filtros y orden opcionales usando sp_executesql con parámetros, sin posibilidad de inyección SQL.",
    blocks: [
      {
        type: "p",
        text: "El buscador de la tienda tiene filtros opcionales: nombre, precio máximo y orden. Un desarrollador arma el SQL pegando textos con lo que escribe el usuario. Todo funciona, hasta que alguien escribe en el buscador `x'; DROP TABLE dbo.Productos; --`.",
      },
      {
        type: "term",
        term: "SQL dinámico",
        definition: "una consulta que se arma como texto mientras el programa corre y después se ejecuta. Útil cuando la forma de la consulta depende de lo que eligió el usuario.",
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: "un ataque en el que un texto del usuario se mezcla con el SQL y se ejecuta como si fuera parte de la consulta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Usar parámetros es como un formulario con casilleros: lo que alguien escriba en «nombre» siempre será un nombre, nunca una instrucción nueva. Concatenar es dejar que un desconocido te dicte la carta mientras tú escribes palabra por palabra lo que te dice.",
      },
      { type: "h2", text: "Lo que no hay que hacer" },
      {
        type: "code",
        lang: "sql",
        code: `-- MAL: el texto del usuario pasa a formar parte del SQL
DECLARE @sql nvarchar(max) =
    N'SELECT ProductoId, Nombre FROM dbo.Productos WHERE Nombre LIKE ''' + @nombre + N'%''';
EXEC (@sql);`,
      },
      {
        type: "check",
        question: "Con el código de arriba, alguien busca `x'; DROP TABLE dbo.Productos; --`. ¿Qué ejecuta SQL Server?",
        options: [
          "Una búsqueda de productos que empiezan con ese texto raro, porque todo lo que escribe el usuario queda entre comillas.",
          "La búsqueda de «x», después `DROP TABLE dbo.Productos`, y el resto queda comentado.",
          "Nada: SQL Server detecta el ataque por las palabras `DROP TABLE` y bloquea la consulta antes de ejecutarla.",
        ],
        answer: 1,
        explanation: "La comilla del usuario cierra el texto, el punto y coma termina la instrucción y `--` comenta lo que sobra. Si la conexión tiene permisos para borrar tablas, la tabla desaparece. SQL Server no distingue tu SQL del que se coló.",
      },
      { type: "h2", text: "sp_executesql con parámetros" },
      {
        type: "code",
        lang: "sql",
        code: `DECLARE @sql nvarchar(max) = N'SELECT ProductoId, Nombre, Precio FROM dbo.Productos WHERE 1 = 1';
IF @nombre    IS NOT NULL SET @sql += N' AND Nombre LIKE @nombre + N''%''';
IF @precioMax IS NOT NULL SET @sql += N' AND Precio <= @precioMax';

IF @ordenarPor NOT IN (N'Nombre', N'Precio') SET @ordenarPor = N'Nombre';
SET @sql += N' ORDER BY ' + QUOTENAME(@ordenarPor) + N';';

EXEC sys.sp_executesql @sql,
     N'@nombre nvarchar(100), @precioMax decimal(19,4)',
     @nombre = @nombre, @precioMax = @precioMax;`,
      },
      {
        type: "p",
        text: "El texto del SQL solo contiene **nombres** de parámetros (`@nombre`, `@precioMax`), nunca sus valores. `sp_executesql` recibe el SQL, la lista de parámetros con sus tipos y los valores por separado. El usuario puede escribir lo que quiera: siempre será un valor a comparar.",
      },
      {
        type: "term",
        term: "QUOTENAME",
        definition: "una función que envuelve un nombre de columna o tabla entre corchetes y escapa los caracteres peligrosos, por ejemplo `Precio` → `[Precio]`.",
      },
      {
        type: "p",
        text: "Los nombres de columnas no pueden ir como parámetros, así que el orden necesita otra defensa: primero una **lista permitida** (solo `Nombre` o `Precio`) y después `QUOTENAME`. Así, aunque alguien manipule el pedido, el nombre nunca sale de las opciones que tú definiste.",
      },
      {
        type: "compare",
        caption: "Dos formas de ejecutar SQL dinámico",
        columns: ["Concatenar y EXEC()", "sp_executesql con parámetros"],
        rows: [
          { label: "Inyección SQL", values: ["Posible", "Imposible para los valores"] },
          { label: "Reutilización del plan", values: ["Un plan nuevo por cada valor distinto", "Un plan por combinación de filtros, reutilizable"] },
          { label: "Tipos de datos", values: ["Todo es texto", "Cada parámetro con su tipo"] },
        ],
      },
      { type: "h2", text: "Por qué no la consulta «universal»" },
      {
        type: "p",
        text: "Una alternativa común es `WHERE (@nombre IS NULL OR Nombre LIKE @nombre + N'%') AND (@precioMax IS NULL OR Precio <= @precioMax)`. Es segura, pero SQL Server arma un único plan para todas las combinaciones de filtros, y suele ser mediocre para casi todas. El SQL dinámico parametrizado da un plan bueno por combinación; agregar `OPTION (RECOMPILE)` es la otra salida, a cambio de compilar en cada ejecución.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un procedimiento almacenado no es seguro por ser procedimiento. Si adentro concatena sus parámetros en un `EXEC(@sql)`, la inyección sigue ahí. Lo mismo vale en tu app: usa siempre parámetros del driver, nunca interpolación de textos.",
      },
      {
        type: "check",
        question: "La API recibe `orden=Precio` en la URL y quiere usarlo en el `ORDER BY`. ¿Qué es lo correcto?",
        options: [
          "Pasarlo como parámetro de `sp_executesql`: `ORDER BY @orden`, que evita la inyección y ordena por esa columna.",
          "Validarlo contra una lista de columnas permitidas y agregarlo con `QUOTENAME`.",
          "Concatenarlo tal cual, porque es solo el nombre de una columna.",
        ],
        answer: 1,
        explanation: "`ORDER BY @orden` ordena por el valor constante del parámetro, es decir, no ordena nada útil. Concatenar sin validar permite inyección. La lista permitida más `QUOTENAME` es la combinación segura.",
      },
      {
        type: "try",
        prompt: "Agrega al buscador un filtro opcional por `CategoriaId` (entero) siguiendo el mismo patrón seguro. ¿Qué dos lugares del código cambian?",
        answer: "Agregas `IF @categoriaId IS NOT NULL SET @sql += N' AND CategoriaId = @categoriaId';` y sumas el parámetro en las dos partes de `sp_executesql`: en la lista de definiciones (`@categoriaId int`) y en los valores (`@categoriaId = @categoriaId`).",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Permisos y parámetros protegen la puerta. En la próxima lección vas a proteger los datos mismos: que cada cliente vea solo sus filas y que la información sensible esté cifrada.",
      },
    ],
    keyTakeaways: [
      "Nunca concatenes valores del usuario en un SQL: usa `sp_executesql` con parámetros.",
      "Los nombres de columnas se validan con una lista permitida y se envuelven con `QUOTENAME`.",
      "El SQL dinámico parametrizado da un buen plan por combinación de filtros.",
      "Ser procedimiento almacenado no protege si adentro se concatena.",
    ],
  },
  {
    slug: "sqlserver-rls-y-cifrado",
    title: "Proteger los datos: Row-Level Security y cifrado",
    summary: "Filtra filas por cliente con Row-Level Security y elige entre TLS, TDE, Always Encrypted y enmascaramiento según de quién te proteges.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "aislar los datos de cada cliente con Row-Level Security y elegir el tipo de cifrado según la amenaza.",
    blocks: [
      {
        type: "p",
        text: "Una plataforma de facturación atiende a 300 comercios en la misma base. Cada consulta debería llevar `WHERE ComercioId = @actual`. Un día, un desarrollador lo olvida en un endpoint nuevo y un comercio ve las facturas de otro. Ese tipo de olvido se puede atajar en la base.",
      },
      {
        type: "term",
        term: "Row-Level Security (RLS)",
        definition: "una función de SQL Server que agrega automáticamente un filtro de filas a cada consulta según quién pregunta, sin cambiar el código de la app.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "RLS es como la tarjeta de un hotel: todos usan el mismo ascensor, pero tu tarjeta solo abre tu piso. Aunque presiones otro botón, la puerta no se abre. Así, aunque una consulta olvide el filtro, solo ve las filas de su comercio.",
      },
      { type: "h2", text: "Cómo se arma RLS" },
      {
        type: "code",
        lang: "sql",
        code: `-- Antes: CREATE SCHEMA seguridad;
CREATE FUNCTION seguridad.fn_PorComercio (@ComercioId int)
RETURNS TABLE WITH SCHEMABINDING
AS RETURN
    SELECT 1 AS permitido
    WHERE @ComercioId = CAST(SESSION_CONTEXT(N'ComercioId') AS int);
GO
CREATE SECURITY POLICY seguridad.PoliticaComercios
    ADD FILTER PREDICATE seguridad.fn_PorComercio(ComercioId) ON ventas.Facturas,
    ADD BLOCK  PREDICATE seguridad.fn_PorComercio(ComercioId) ON ventas.Facturas AFTER INSERT
WITH (STATE = ON);
GO
-- La app lo fija al abrir cada conexión, y nadie puede cambiarlo después
EXEC sys.sp_set_session_context @key = N'ComercioId', @value = 42, @read_only = 1;`,
      },
      {
        type: "p",
        text: "La función inline decide si una fila es visible: solo cuando su `ComercioId` coincide con el que la app guardó en `SESSION_CONTEXT`. `WITH SCHEMABINDING`, obligatorio en estas funciones, impide cambiar por debajo las tablas que usa. La política la aplica de dos formas: el **filtro** oculta filas en las lecturas y el **bloqueo** impide insertar facturas a nombre de otro comercio.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "RLS es tan segura como el lugar donde se fija el contexto. Lo fija el código de la app al abrir la conexión, con `@read_only = 1`, a partir de la sesión autenticada; nunca a partir de un dato que mande el usuario.",
      },
      {
        type: "check",
        question: "Con la política activa y el contexto en 42, un endpoint ejecuta `SELECT * FROM ventas.Facturas;` sin ningún WHERE. ¿Qué devuelve?",
        options: ["Todas las facturas de todos los comercios.", "Solo las facturas del comercio 42.", "Un error por falta de filtro."],
        answer: 1,
        explanation: "La política agrega el filtro a cada consulta que toca la tabla. El endpoint olvidó el WHERE, pero la base lo puso igual. Es una segunda línea de defensa, no un reemplazo de escribir bien las consultas.",
      },
      { type: "h2", text: "Cifrado: de quién te proteges" },
      {
        type: "term",
        term: "TDE",
        definition: "Transparent Data Encryption: cifra los archivos de datos, el log y los respaldos en disco. Quien tiene permisos de consulta sigue viendo los datos normalmente.",
      },
      {
        type: "term",
        term: "Always Encrypted",
        definition: "cifrado que ocurre en el driver de la app: el servidor solo ve los datos cifrados, y ni siquiera un administrador de la base puede leerlos.",
      },
      {
        type: "compare",
        caption: "Cada herramienta protege contra una amenaza distinta",
        columns: ["Te protege de", "No te protege de"],
        rows: [
          { label: "TLS (conexión cifrada)", values: ["Alguien espiando la red", "Quien tiene acceso al servidor"] },
          { label: "TDE", values: ["Robo de discos o de archivos de respaldo", "Usuarios con permiso de consulta"] },
          { label: "Always Encrypted", values: ["Administradores y atacantes dentro del servidor", "La app comprometida, que tiene las claves"] },
          { label: "Enmascaramiento dinámico", values: ["Miradas casuales en pantallas y reportes", "Un usuario decidido: es presentación, no seguridad"] },
        ],
      },
      {
        type: "p",
        text: "Always Encrypted usa una clave maestra guardada fuera de SQL Server, por ejemplo en Azure Key Vault, y una clave de columna guardada cifrada en la base. El cifrado **determinista** permite buscar por igualdad pero revela qué valores se repiten; el **aleatorio** es más seguro pero no admite búsquedas. La cadena de conexión de la app necesita `Column Encryption Setting=Enabled`.",
      },
      {
        type: "check",
        question: "Por regulación, el equipo de administración de bases no debe poder leer los números de documento de los clientes. ¿Qué usas?",
        options: ["TDE", "Always Encrypted", "Enmascaramiento dinámico de datos"],
        answer: 1,
        explanation: "TDE descifra los datos para cualquiera con permisos de consulta, y el enmascaramiento se puede saltar con permisos suficientes. Always Encrypted cifra en la app, así que el servidor y sus administradores solo ven datos cifrados.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para saber qué pasó, activa **SQL Server Audit**: registra inicios de sesión fallidos, cambios de permisos y accesos a tablas sensibles, y envía esos registros fuera del servidor. SQL Server 2022 suma **Ledger**, que permite demostrar que nadie alteró el historial de una tabla.",
      },
      {
        type: "try",
        prompt: "Para la plataforma de facturación, decide qué aplicarías a cada dato: el comercio dueño de cada factura, los números de tarjeta y los archivos de respaldo que se guardan en otro lugar.",
        answer: "Comercio dueño: Row-Level Security con `SESSION_CONTEXT` fijado por la app. Números de tarjeta: lo ideal es no guardarlos (usar el token del proveedor de pagos); si no queda otra, Always Encrypted. Respaldos: TDE, o al menos respaldos cifrados, más la conexión siempre con TLS.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los datos están protegidos de miradas ajenas. Falta protegerlos de los accidentes: un `DELETE` sin `WHERE`, un disco que muere o un centro de datos que se cae. Eso es lo próximo.",
      },
    ],
    keyTakeaways: [
      "Row-Level Security filtra filas automáticamente según el contexto que fija la app.",
      "Fija `SESSION_CONTEXT` desde el código con `@read_only = 1`, nunca con datos del usuario.",
      "TDE protege archivos en disco; Always Encrypted protege incluso de los administradores.",
      "El enmascaramiento dinámico es presentación, no un control de seguridad fuerte.",
    ],
  },
  {
    slug: "sqlserver-respaldos-y-alta-disponibilidad",
    title: "No perder datos: respaldos, restauración y réplicas",
    summary: "Define RPO y RTO, elige el modelo de recuperación, combina respaldos completos, diferenciales y de log, restaura a un minuto y conoce Always On.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "diseñar una estrategia de respaldos a partir de RPO y RTO y restaurar una base al minuto anterior a un error.",
    blocks: [
      {
        type: "p",
        text: "Martes, 14:37. Alguien ejecuta `DELETE FROM dbo.Pedidos` en producción olvidando el `WHERE`. La pregunta no es si tienes respaldos, sino dos cosas muy concretas: hasta qué minuto puedes recuperar y cuánto tardas en volver a funcionar.",
      },
      {
        type: "term",
        term: "RPO",
        definition: "Recovery Point Objective: cuántos datos puedes perder, medido en tiempo. Un RPO de 15 minutos significa que, en el peor caso, pierdes los últimos 15 minutos.",
      },
      {
        type: "term",
        term: "RTO",
        definition: "Recovery Time Objective: cuánto tiempo puede estar caído el sistema hasta que vuelve a funcionar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El respaldo completo es una foto de toda la casa. El diferencial es una foto solo de lo que cambió desde esa foto. El respaldo de log es un video de cada movimiento: con él puedes volver a cualquier segundo, por ejemplo al instante antes de que se cayera el jarrón.",
      },
      { type: "h2", text: "Modelos de recuperación y tipos de respaldo" },
      {
        type: "term",
        term: "Modelo de recuperación",
        definition: "la opción de cada base que decide cuánto conserva el log y, por lo tanto, a qué momentos puedes volver al restaurar.",
      },
      {
        type: "compare",
        caption: "Los tres modelos de recuperación",
        columns: ["Qué permite", "Úsalo para"],
        rows: [
          { label: "SIMPLE", values: ["Volver solo al momento de un respaldo completo o diferencial", "Desarrollo, o datos que puedes regenerar"] },
          { label: "FULL", values: ["Volver a cualquier segundo, con respaldos de log", "Producción"] },
          { label: "BULK_LOGGED", values: ["Como FULL, registrando menos durante cargas masivas", "Ratos puntuales de importaciones grandes"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Domingo: completo; cada noche: diferencial; cada 15 minutos: log (RPO de 15 min)
BACKUP DATABASE Tienda TO DISK = N'/var/opt/mssql/backup/Tienda_full.bak'
    WITH COMPRESSION, CHECKSUM;

BACKUP DATABASE Tienda TO DISK = N'/var/opt/mssql/backup/Tienda_diff.bak'
    WITH DIFFERENTIAL, COMPRESSION, CHECKSUM;

BACKUP LOG Tienda TO DISK = N'/var/opt/mssql/backup/Tienda_log_1430.trn'
    WITH COMPRESSION, CHECKSUM;`,
        caption: "CHECKSUM verifica las páginas al respaldar. SQL Server 2022 también puede respaldar a almacenamiento compatible con S3.",
      },
      {
        type: "check",
        question: "La base de pedidos está en modelo SIMPLE, con un respaldo completo cada noche. ¿Puedes recuperarla tal como estaba a las 14:36?",
        options: [
          "Sí, siempre se puede volver a cualquier minuto, porque el log guarda todo hasta el próximo respaldo.",
          "No: en SIMPLE no hay respaldos de log, así que solo puedes volver a la noche anterior.",
          "Sí, si el servidor no se reinició desde la noche, porque el log todavía tiene los cambios del día.",
        ],
        answer: 1,
        explanation: "En SIMPLE el log se vacía solo y no se puede respaldar. Lo más cercano es el completo de anoche: pierdes todo el día. Para volver a un minuto necesitas modelo FULL con respaldos de log.",
      },
      { type: "h2", text: "Restaurar al minuto anterior" },
      {
        type: "code",
        lang: "sql",
        code: `-- Restaura una COPIA hasta las 14:36, sin tocar la base dañada
RESTORE DATABASE Tienda_Recuperada FROM DISK = N'/var/opt/mssql/backup/Tienda_full.bak'
    WITH MOVE N'Tienda'     TO N'/var/opt/mssql/data/Tienda_Recuperada.mdf',
         MOVE N'Tienda_log' TO N'/var/opt/mssql/data/Tienda_Recuperada.ldf',
         NORECOVERY;
RESTORE DATABASE Tienda_Recuperada FROM DISK = N'/var/opt/mssql/backup/Tienda_diff.bak' WITH NORECOVERY;
RESTORE LOG Tienda_Recuperada FROM DISK = N'/var/opt/mssql/backup/Tienda_log_1430.trn' WITH NORECOVERY;
RESTORE LOG Tienda_Recuperada FROM DISK = N'/var/opt/mssql/backup/Tienda_log_1445.trn'
    WITH STOPAT = '2026-12-15T14:36:00', RECOVERY;`,
      },
      {
        type: "p",
        text: "Se aplica en orden: completo, diferencial y cada log. `NORECOVERY` deja la base esperando más respaldos; el último usa `STOPAT` para frenar en el minuto exacto y `RECOVERY` para abrirla. Restaurar en una copia te permite rescatar solo los pedidos borrados, sin perder lo que pasó después de las 14:37.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un respaldo que nunca restauraste es una suposición. Automatiza restauraciones de prueba en otro servidor y ejecuta `DBCC CHECKDB` sobre la copia: es la única forma de saber que tus respaldos sirven y cuánto tarda de verdad recuperar.",
      },
      { type: "h2", text: "Réplicas: seguir funcionando si cae un servidor" },
      {
        type: "list",
        items: [
          "**Always On Availability Groups:** copian una o varias bases a réplicas secundarias enviando el log.",
          "**Commit sincrónico:** la primaria espera a la secundaria antes de confirmar; cero pérdida, algo más de latencia.",
          "**Commit asincrónico:** no espera; ideal para un sitio lejano, con posible pérdida mínima si hay que forzar el cambio.",
          "**Listener:** un nombre que siempre apunta a la primaria, así la app no cambia su conexión tras un failover.",
          "**Contained AG (SQL Server 2022):** también replica logins y tareas del Agent, que antes había que copiar a mano.",
        ],
      },
      {
        type: "check",
        question: "Quieres una réplica en otra región, a cientos de kilómetros, para desastres. No toleras que cada venta tarde más. ¿Qué modo eliges?",
        options: [
          "Sincrónico, porque nunca pierde datos y la distancia apenas suma un par de milisegundos a cada venta.",
          "Asincrónico: la primaria no espera a la réplica lejana, a cambio de poder perder los últimos segundos si hay desastre.",
          "Ninguno: con respaldos diarios copiados a otra región alcanza para cubrir cualquier desastre sin perder ventas.",
        ],
        answer: 1,
        explanation: "Con la réplica lejos, el modo sincrónico sumaría la demora del viaje a cada confirmación. El asincrónico mantiene la velocidad y acepta un RPO de segundos. Es común combinar: sincrónico con una réplica cercana y asincrónico con la lejana.",
      },
      {
        type: "try",
        prompt: "La farmacia dice: «podemos perder como máximo 5 minutos de ventas y estar caídos como máximo una hora». ¿Qué modelo de recuperación y frecuencia de respaldos de log propones?",
        answer: "Modelo FULL, respaldo de log como máximo cada 5 minutos (mejor algo menos), más completos y diferenciales periódicos para que la restauración no tenga que aplicar cientos de logs. Y una prueba de restauración que confirme que se recupera en menos de una hora; si no, se suma una réplica.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus datos ya sobreviven a errores y caídas. En la próxima lección vas a diagnosticar el reclamo más común de todos: «la base está lenta», empezando por lo que el propio servidor registra.",
      },
    ],
    keyTakeaways: [
      "Define RPO y RTO primero; la estrategia sale de esos números.",
      "En modelo FULL, con respaldos de log, puedes restaurar a un minuto exacto con `STOPAT`.",
      "Prueba tus restauraciones y ejecuta `DBCC CHECKDB` sobre la copia.",
      "Always On replica bases: sincrónico sin pérdida, asincrónico para sitios lejanos.",
    ],
  },
  {
    slug: "sqlserver-esperas-y-configuracion",
    title: "El servidor está lento: esperas y configuración básica",
    summary: "Diagnostica un SQL Server lento empezando por las estadísticas de espera, revisa la configuración básica y sigue un método antes de cambiar nada.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "leer las esperas principales de una instancia para saber qué recurso falta y revisar las opciones de configuración más importantes.",
    blocks: [
      {
        type: "p",
        text: "Lunes a la mañana llega el mensaje: «SQL Server está lento». ¿Lento para qué? ¿Desde cuándo? Puedes empezar a cambiar cosas a ciegas o puedes preguntarle al motor en qué está perdiendo el tiempo. Él lleva la cuenta.",
      },
      {
        type: "term",
        term: "Estadísticas de espera",
        definition: "el registro que lleva SQL Server de cada vez que una tarea no pudo avanzar y por qué: esperar el disco, un bloqueo, la CPU o la escritura del log.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un buen médico no receta antes de medir: primero toma la temperatura y pide análisis. Las esperas son los análisis del servidor: te dicen qué recurso falta antes de tocar nada.",
      },
      { type: "h2", text: "Leer las esperas" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT TOP (10) wait_type,
       wait_time_ms / 1000 AS espera_seg,
       CAST(100.0 * wait_time_ms / SUM(wait_time_ms) OVER () AS decimal(5, 2)) AS pct
FROM sys.dm_os_wait_stats
WHERE wait_type NOT IN (N'SLEEP_TASK', N'LAZYWRITER_SLEEP', N'XE_TIMER_EVENT',
                        N'REQUEST_FOR_DEADLOCK_SEARCH', N'CHECKPOINT_QUEUE',
                        N'SQLTRACE_INCREMENTAL_FLUSH_SLEEP', N'BROKER_TASK_STOP')
ORDER BY wait_time_ms DESC;`,
        caption: "Se excluyen esperas «de descanso», que no indican ningún problema.",
      },
      {
        type: "compare",
        caption: "Las esperas más comunes y qué sugieren",
        columns: ["Qué significa", "Dónde mirar"],
        rows: [
          { label: "PAGEIOLATCH_*", values: ["Esperar páginas del disco", "Índices faltantes o poca memoria"] },
          { label: "LCK_M_*", values: ["Esperar un bloqueo", "Transacciones largas, cadenas de bloqueo"] },
          { label: "WRITELOG", values: ["Esperar la escritura del log", "Disco del log lento o muchas confirmaciones pequeñas"] },
          { label: "CXPACKET / CXCONSUMER", values: ["Coordinar consultas en paralelo", "Configuración de paralelismo, consultas grandes"] },
          { label: "SOS_SCHEDULER_YIELD", values: ["Esperar turno de CPU", "Consultas que hacen mucho cálculo"] },
        ],
      },
      {
        type: "p",
        text: "Estos números se acumulan desde el último reinicio, así que conviene tomar una foto, esperar un rato con carga y tomar otra para ver la diferencia. Ninguna espera es mala por sí sola: lo importante es cuál domina y si cambió respecto de un día normal.",
      },
      {
        type: "check",
        question: "Desde que se lanzó un reporte nuevo, la espera dominante pasó a ser `PAGEIOLATCH_SH`. ¿Por dónde empiezas?",
        options: [
          "Por los bloqueos: matar las sesiones que esperan, porque `PAGEIOLATCH_SH` indica que una sesión retiene páginas.",
          "Por las consultas del reporte: probablemente leen muchas páginas del disco por falta de un índice adecuado.",
          "Por el disco del log, porque `PAGEIOLATCH_SH` aparece cuando las confirmaciones tardan en escribirse.",
        ],
        answer: 1,
        explanation: "`PAGEIOLATCH` significa esperar páginas que no estaban en memoria. Una consulta que lee de más (un Scan donde haría falta un Seek) es la causa más frecuente. Query Store te dice qué consultas leen más.",
      },
      { type: "h2", text: "Configuración que conviene revisar" },
      {
        type: "term",
        term: "MAXDOP",
        definition: "el máximo de núcleos de CPU que puede usar una sola consulta en paralelo.",
      },
      {
        type: "list",
        items: [
          "**max server memory:** deja memoria libre para el sistema operativo; por defecto SQL Server intenta tomar casi toda.",
          "**MAXDOP:** según los núcleos del servidor; el instalador moderno propone un valor razonable.",
          "**cost threshold for parallelism:** el valor de fábrica, 5, es muy bajo; 50 es un punto de partida común.",
          "**tempdb:** varios archivos de datos del mismo tamaño; el instalador ya lo hace en versiones recientes.",
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `EXEC sys.sp_configure N'show advanced options', 1;  RECONFIGURE;
EXEC sys.sp_configure N'max server memory (MB)', 28672;   RECONFIGURE;  -- servidor de 32 GB
EXEC sys.sp_configure N'cost threshold for parallelism', 50; RECONFIGURE;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los valores de ejemplo son un punto de partida, no una receta. Cambia una opción por vez, anota por qué y mide antes y después. Cambiar cinco cosas juntas hace imposible saber cuál ayudó y cuál empeoró.",
      },
      {
        type: "check",
        question: "Un servidor de 32 GB tiene `max server memory` en su valor de fábrica. A media mañana, el sistema operativo empieza a quedarse sin memoria y todo se pone lento. ¿Qué ajuste revisas?",
        options: [
          "Subir `MAXDOP` para que las consultas usen más núcleos y terminen antes, liberando la memoria que ocupan.",
          "Bajar `max server memory` para que SQL Server deje memoria libre al sistema operativo.",
          "Bajar `cost threshold for parallelism` a 1, para que las consultas se repartan y cada una pida menos memoria.",
        ],
        answer: 1,
        explanation: "Con el valor de fábrica, SQL Server puede ir tomando casi toda la memoria y dejar al sistema operativo sin margen. Fijar un máximo, por ejemplo unos 28 GB en un servidor de 32 GB dedicado, deja espacio para el resto. MAXDOP y el umbral de paralelismo no tienen que ver con la memoria.",
      },
      { type: "h2", text: "Un método en cinco pasos" },
      {
        type: "list",
        ordered: true,
        items: [
          "Revisa que la configuración básica sea razonable.",
          "Mira las esperas dominantes para saber qué recurso falta.",
          "Usa Query Store para encontrar las consultas que más consumen ese recurso.",
          "Corrige la consulta o el índice y compara lecturas lógicas antes y después.",
          "Monitorea siempre: alertas por bloqueos largos, crecimiento del log y respaldos fallidos.",
        ],
      },
      {
        type: "p",
        text: "En el paso 4 ayudan dos vistas: `sys.dm_db_index_usage_stats` muestra índices que nadie lee (y solo cuestan en escrituras), y `sys.dm_db_missing_index_details` sugiere índices faltantes. Tómalas como pistas: la vista de faltantes suele proponer índices parecidos entre sí que conviene unificar.",
      },
      {
        type: "try",
        prompt: "La espera dominante de una base es `WRITELOG` y la app inserta 10.000 filas de a una, cada una en su propia transacción. ¿Qué dos cosas revisarías?",
        answer: "1) El disco del log: si es lento, cada confirmación espera. 2) La forma de insertar: agrupar las filas en transacciones más grandes o insertarlas en lote (por ejemplo, con un parámetro con valor de tabla) reduce de 10.000 a unas pocas las esperas de escritura del log.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Falta la última pieza del trabajo en equipo: probar el código de la base y llevar cambios a producción sin sustos. Esa es la última lección de la ruta.",
      },
    ],
    keyTakeaways: [
      "Empieza a diagnosticar por las estadísticas de espera: dicen qué recurso falta.",
      "PAGEIOLATCH apunta a lecturas de disco, LCK a bloqueos y WRITELOG al log.",
      "Revisa max server memory, MAXDOP, cost threshold for parallelism y tempdb.",
      "Cambia una cosa por vez y mide antes y después.",
    ],
  },
  {
    slug: "sqlserver-tests-despliegue-y-errores-comunes",
    title: "Llevar cambios a producción: tests, despliegues y errores comunes",
    summary: "Prueba procedimientos con tSQLt, despliega cambios de esquema con migraciones idempotentes y patrón expandir y contraer, y evita errores típicos.",
    skillId: "sqlserver",
    level: "avanzado",
    minutes: 10,
    module: "En producción",
    objective: "escribir un test automático para un procedimiento, desplegar un cambio de esquema sin cortar la app y reconocer los errores más comunes en SQL Server.",
    blocks: [
      {
        type: "p",
        text: "Viernes, 18:00. Un script de despliegue renombra una columna que la app todavía usa, falla a la mitad y deja la base en un estado que nadie conoce. Los cambios de base de datos merecen el mismo cuidado que el código: tests, versiones y pasos que se pueden repetir.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un script numerado que lleva la base de una versión a la siguiente. Se guarda en el repositorio y se aplica una vez, en orden, en cada entorno.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como el registro de reformas de un edificio: cada reforma tiene número, se hace una sola vez y en orden. Si tienes tres edificios iguales (desarrollo, pruebas y producción), aplicando el mismo registro quedan idénticos.",
      },
      { type: "h2", text: "Probar el código de la base" },
      {
        type: "term",
        term: "tSQLt",
        definition: "un framework de tests de código abierto para SQL Server: escribes los tests como procedimientos en T-SQL y se ejecutan dentro de una transacción que se deshace al final.",
      },
      {
        type: "code",
        lang: "sql",
        code: `EXEC tSQLt.NewTestClass N'PruebasTransferir';
GO
CREATE PROCEDURE PruebasTransferir.[test mueve el monto entre cuentas]
AS
BEGIN
    EXEC tSQLt.FakeTable N'dbo.Cuentas';   -- tabla vacía y aislada
    INSERT INTO dbo.Cuentas (CuentaId, Saldo) VALUES (1, 1000), (2, 0);

    EXEC dbo.usp_Transferir @Origen = 1, @Destino = 2, @Monto = 300;

    DECLARE @saldo decimal(19, 4) = (SELECT Saldo FROM dbo.Cuentas WHERE CuentaId = 2);
    EXEC tSQLt.AssertEquals @Expected = 300, @Actual = @saldo;
END;
GO
EXEC tSQLt.Run N'PruebasTransferir';`,
      },
      {
        type: "p",
        text: "`FakeTable` reemplaza la tabla real por una vacía solo durante el test, así preparas exactamente los datos que necesitas. Después ejecutas el procedimiento y comparas con `AssertEquals`. tSQLt se instala en bases de desarrollo y de CI, nunca en producción.",
      },
      {
        type: "p",
        text: "La otra mitad son los **tests de integración** desde tu app: en el pipeline de CI levantas SQL Server en un contenedor (como en la primera lección), aplicas las migraciones y corres los tests de la app contra esa base real. Herramientas como Testcontainers lo automatizan.",
      },
      {
        type: "check",
        question: "Quieres un test para el caso «monto negativo». ¿Qué debería verificar?",
        options: [
          "Que el saldo de la cuenta de origen aumente, ya que restar un monto negativo es sumar.",
          "Que el procedimiento lance el error propio (por ejemplo, con `tSQLt.ExpectException`) y ningún saldo cambie.",
          "Que el procedimiento tarde menos de un segundo, porque los montos negativos se rechazan antes de tocar las tablas.",
        ],
        answer: 1,
        explanation: "El comportamiento esperado es rechazar la operación: debe haber error y los datos deben quedar intactos. tSQLt tiene `ExpectException` para declarar que el error es lo esperado.",
      },
      { type: "h2", text: "Desplegar sin cortar la app" },
      {
        type: "p",
        text: "Hay dos estilos. Con **migraciones** (EF Core, Flyway o DbUp) escribes cada paso. Con un **proyecto SQL** describes cómo debe quedar el esquema, se compila en un archivo `.dacpac` y `SqlPackage` calcula las diferencias contra la base. En los dos casos, el script se revisa y se prueba antes de producción.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Migración 042: idempotente, se puede ejecutar dos veces sin error
IF COL_LENGTH(N'dbo.Pedidos', N'Moneda') IS NULL
    ALTER TABLE dbo.Pedidos
        ADD Moneda char(3) NOT NULL CONSTRAINT DF_Pedidos_Moneda DEFAULT 'ARS';

IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = N'IX_Pedidos_Moneda')
    CREATE NONCLUSTERED INDEX IX_Pedidos_Moneda ON dbo.Pedidos (Moneda);`,
      },
      {
        type: "diagram",
        caption: "Expandir y contraer: renombrar una columna en pasos que nunca rompen la versión de la app que está corriendo.",
        layout: "flow",
        nodes: [
          { label: "Expandir", sub: "agregar la columna nueva" },
          { label: "App escribe en ambas" },
          { label: "Copiar datos", sub: "en lotes" },
          { label: "App usa solo la nueva" },
          { label: "Contraer", sub: "borrar la vieja", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Hay que cambiar el nombre de `Mail` a `Email` en una tabla que la app usa todo el tiempo. ¿Cuál es el plan más seguro?",
        options: [
          "Ejecutar `sp_rename` y desplegar la app nueva al mismo tiempo, en el horario de menos tráfico, para que el corte dure segundos.",
          "Agregar `Email`, desplegar una app que escriba en las dos, copiar los datos en lotes, pasar la app a `Email` y luego borrar `Mail`.",
          "Avisar a los usuarios y apagar la app un sábado, renombrar con `sp_rename` y volver a encenderla con la versión nueva.",
        ],
        answer: 1,
        explanation: "Renombrar de golpe rompe la versión de la app que sigue corriendo durante el despliegue. Expandir y contraer mantiene compatibles la versión vieja y la nueva en cada paso, y cada paso se puede revertir.",
      },
      { type: "h2", text: "Errores comunes en equipos reales" },
      {
        type: "compare",
        caption: "Lo que vas a encontrar en proyectos heredados, y qué hacer en su lugar",
        columns: ["Por qué duele", "Qué hacer"],
        rows: [
          { label: "`NOLOCK` en todas partes", values: ["Datos sucios, duplicados o faltantes", "RCSI y buenos índices"] },
          { label: "La app conecta como `sa`", values: ["Un error de la app expone toda la instancia", "Login propio con un rol mínimo"] },
          { label: "Transacciones que esperan al usuario", values: ["Bloqueos en cadena", "Abrir, cambiar y confirmar en milisegundos"] },
          { label: "Parámetros `nvarchar` contra columnas `varchar`", values: ["Conversiones que anulan índices", "Alinear los tipos"] },
          { label: "Respaldos nunca restaurados", values: ["Descubrir en una emergencia que no sirven", "Restauraciones de prueba automáticas"] },
        ],
      },
      {
        type: "try",
        prompt: "Heredas una base y tienes una hora para revisarla. Elige tres consultas o comprobaciones de esta ruta que harías primero y di por qué.",
        answer: "Una buena selección: 1) Revisar con qué login se conecta la app y sus permisos (seguridad). 2) Confirmar el modelo de recuperación y la fecha del último respaldo en `msdb` (no perder datos). 3) Mirar las esperas dominantes y las consultas que más consumen en Query Store (rendimiento). Con eso sabes dónde están los riesgos más grandes.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes diseñar tablas, escribir T-SQL robusto, encontrar consultas lentas, proteger los datos y llevar cambios a producción. Para seguir, la ruta de C# te enseña a usar SQL Server desde una app .NET, y la de Docker, CI/CD y observabilidad, a automatizar todo lo que viste.",
      },
    ],
    keyTakeaways: [
      "Prueba procedimientos con tSQLt y la app con tests de integración contra un SQL Server en contenedor.",
      "Versiona los cambios de esquema como migraciones idempotentes guardadas en el repositorio.",
      "Para cambios que rompen, expande y contrae en pasos compatibles.",
      "Los errores más caros son conocidos: NOLOCK, `sa` en la app, transacciones largas y respaldos sin probar.",
    ],
  },
];

export default lessons;
