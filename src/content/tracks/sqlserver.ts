import type { Track } from "../types";

const track: Track = {
  slug: "sqlserver",
  title: "SQL Server 2022 de cero a producción",
  description:
    "Domina T-SQL, índices, planes de ejecución, transacciones, seguridad y alta disponibilidad en SQL Server 2022 para construir y operar bases de datos rápidas y confiables.",
  kind: "tecnologia",
  icon: "🧮",
  skillIds: ["sqlserver"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "sqlserver-arquitectura-y-herramientas",
      title: "Arquitectura de SQL Server y herramientas de trabajo",
      summary:
        "Cómo está construido SQL Server 2022: motor relacional, motor de almacenamiento, páginas, archivos de datos y log, tempdb y las herramientas que usarás.",
      skillId: "sqlserver",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "SQL Server es el motor relacional de Microsoft y uno de los más usados en empresas, bancos y aplicaciones .NET. Antes de escribir T-SQL vale la pena entender qué pasa dentro del servidor cuando envías una consulta, porque casi todas las decisiones de rendimiento, respaldo y concurrencia que tomarás más adelante dependen de este modelo mental.",
        },
        { type: "h2", text: "Las piezas del motor" },
        {
          type: "p",
          text: "Una **instancia** de SQL Server es un proceso (`sqlservr`) que administra varias bases de datos. Dentro de ella conviven dos grandes componentes: el **motor relacional** (también llamado procesador de consultas), que analiza tu T-SQL, lo optimiza y genera un plan de ejecución; y el **motor de almacenamiento**, que lee y escribe páginas, administra bloqueos y garantiza las propiedades ACID mediante el log de transacciones. Debajo de ambos está **SQLOS**, una capa que programa hilos, administra memoria y detecta interbloqueos sin depender del todo del sistema operativo.",
        },
        {
          type: "list",
          items: [
            "**Buffer pool:** la caché de páginas de datos en memoria. SQL Server casi nunca lee directamente del disco para responder; primero trae la página al buffer pool.",
            "**Plan cache:** guarda los planes compilados para reutilizarlos y ahorrar CPU.",
            "**Log de transacciones (.ldf):** registro secuencial de cada cambio. Se escribe antes que los datos (write-ahead logging), lo que permite recuperar la base tras un corte.",
            "**Archivos de datos (.mdf/.ndf):** contienen las tablas e índices organizados en páginas de **8 KB**, agrupadas en extensiones (extents) de 8 páginas, es decir 64 KB.",
            "**tempdb:** base de datos compartida por toda la instancia para tablas temporales, ordenamientos que no caben en memoria y el almacén de versiones de snapshot.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Cuando haces un `COMMIT`, SQL Server solo necesita que el registro del log llegue al disco; las páginas de datos modificadas (páginas sucias) se escriben después mediante el proceso de checkpoint. Por eso un disco de log lento se nota en cada transacción.",
        },
        { type: "h2", text: "Bases de datos del sistema" },
        {
          type: "p",
          text: "Toda instancia tiene cuatro bases del sistema: `master` guarda la configuración de la instancia y los logins; `model` es la plantilla que se copia al crear una base nueva; `msdb` almacena los trabajos del SQL Server Agent y el historial de respaldos; y `tempdb` se recrea vacía cada vez que el servicio arranca. Nunca crees objetos de aplicación en `master`, y respalda `msdb` porque ahí viven tus jobs.",
        },
        { type: "h2", text: "Ediciones y dónde se ejecuta" },
        {
          type: "p",
          text: "SQL Server 2022 (versión 16.x) se ofrece en ediciones Enterprise, Standard, Express (gratuita, limitada a 10 GB por base) y Developer (gratuita, con todas las funciones de Enterprise, solo para desarrollo). Corre en Windows y en Linux, y también en contenedores. En la nube tienes Azure SQL Database (PaaS, gestionado) y Azure SQL Managed Instance, que comparten el mismo motor y casi todo el T-SQL que aprenderás aquí. Lo esencial de esta ruta aplica igual a SQL Server 2025.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Levanta SQL Server 2022 Developer en un contenedor para practicar
docker run -e "ACCEPT_EULA=Y" -e "MSSQL_SA_PASSWORD=Cambia.Esto.2026!" \\
  -p 1433:1433 --name sql2022 -d mcr.microsoft.com/mssql/server:2022-latest

# Conéctate con sqlcmd (go-sqlcmd) y revisa la versión
sqlcmd -S localhost -U sa -P "Cambia.Esto.2026!" -C -Q "SELECT @@VERSION;"`,
          caption: "Un entorno local en un minuto. La opción -C confía en el certificado autofirmado del contenedor.",
        },
        { type: "h2", text: "Herramientas del día a día" },
        {
          type: "list",
          items: [
            "**SQL Server Management Studio (SSMS):** la herramienta principal en Windows para administrar, ver planes de ejecución gráficos y usar el Query Store.",
            "**Visual Studio Code con la extensión MSSQL:** multiplataforma, ideal para desarrollo y para quienes trabajan en macOS o Linux (Azure Data Studio fue retirado).",
            "**sqlcmd:** cliente de línea de comandos para scripts, CI/CD y automatización.",
            "**DMVs (vistas de administración dinámica):** vistas como `sys.dm_exec_requests` o `sys.dm_os_wait_stats` que exponen el estado interno del motor con T-SQL.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- ¿Qué bases hay, qué modelo de recuperación usan y cuánto ocupan?
SELECT d.name,
       d.recovery_model_desc,
       d.compatibility_level,
       CAST(SUM(mf.size) * 8 / 1024.0 AS DECIMAL(10, 1)) AS tamano_mb
FROM sys.databases AS d
JOIN sys.master_files AS mf ON mf.database_id = d.database_id
GROUP BY d.name, d.recovery_model_desc, d.compatibility_level
ORDER BY tamano_mb DESC;`,
          caption: "El tamaño en sys.master_files viene en páginas de 8 KB.",
        },
        {
          type: "p",
          text: "Fíjate en `compatibility_level`: controla qué comportamiento del optimizador usa cada base. En SQL Server 2022 el nivel nativo es 160, y muchas mejoras de rendimiento automático (Intelligent Query Processing) solo se activan con ese nivel. Al migrar desde versiones antiguas, sube el nivel de compatibilidad de forma controlada y con el Query Store encendido para detectar regresiones.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "No uses la cuenta `sa` en tus aplicaciones. Crea un login con los permisos mínimos y deshabilita o renombra `sa` en producción.",
        },
      ],
      keyTakeaways: [
        "El motor relacional optimiza y ejecuta; el de almacenamiento maneja páginas de 8 KB, bloqueos y el log.",
        "El log de transacciones se escribe primero (write-ahead logging): su latencia impacta cada COMMIT.",
        "tempdb es compartida por toda la instancia y es un punto crítico de rendimiento.",
        "Developer Edition y Docker te dan un entorno completo y gratuito para practicar.",
        "El nivel de compatibilidad 160 habilita las mejoras del optimizador de SQL Server 2022.",
      ],
    },
    {
      slug: "sqlserver-tipos-de-datos",
      title: "Tipos de datos en SQL Server: elegir bien desde el principio",
      summary:
        "Enteros, decimales, cadenas Unicode, fechas, uniqueidentifier y JSON en SQL Server: cómo elegir tipos que ahorran espacio y evitan errores sutiles.",
      skillId: "sqlserver",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Elegir el tipo de dato correcto parece un detalle, pero en SQL Server tiene consecuencias directas: cada byte extra en la clave de un índice clustered se repite en todos los índices nonclustered, las conversiones implícitas pueden impedir que se usen índices y un tipo de fecha mal elegido puede cambiar resultados según la configuración regional del servidor.",
        },
        { type: "h2", text: "Números exactos y aproximados" },
        {
          type: "list",
          items: [
            "`tinyint` (1 byte, 0 a 255), `smallint` (2), `int` (4) y `bigint` (8). Usa `int` por defecto y `bigint` para tablas que pueden superar 2.100 millones de filas.",
            "`decimal(p, s)` o `numeric(p, s)`: exactos. Úsalos para dinero y cantidades, por ejemplo `decimal(19, 4)`.",
            "`money`: existe, pero tiene redondeos sorprendentes al multiplicar y dividir; la mayoría de equipos prefiere `decimal`.",
            "`float` y `real`: aproximados. Ideales para mediciones científicas, nunca para saldos.",
            "`bit`: booleano (0, 1 o NULL). SQL Server agrupa hasta 8 columnas `bit` en un byte.",
          ],
        },
        { type: "h2", text: "Cadenas: varchar, nvarchar y collations" },
        {
          type: "p",
          text: "`varchar(n)` almacena caracteres según la página de códigos de la collation; `nvarchar(n)` almacena UTF-16 y ocupa 2 bytes por carácter en el caso común. Desde SQL Server 2019 puedes usar collations UTF-8 (las que terminan en `_UTF8`) con `varchar`, lo que ahorra espacio para textos mayormente latinos. Los literales Unicode llevan prefijo `N`: `N'Ñandú'`. Sin la `N`, los caracteres fuera de la página de códigos se convierten en signos de interrogación.",
        },
        {
          type: "p",
          text: "La **collation** define cómo se comparan y ordenan las cadenas: `Modern_Spanish_CI_AS` es insensible a mayúsculas (CI) y sensible a acentos (AS). Esto afecta a `WHERE`, `ORDER BY`, `GROUP BY` y a las claves únicas. Usa `varchar(max)` o `nvarchar(max)` solo cuando de verdad necesites más de 8.000 bytes; no pueden ser clave de índice y suelen almacenarse fuera de la fila.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si una columna es `varchar` y tu aplicación envía parámetros `nvarchar` (el valor por defecto en muchos drivers), SQL Server convierte la columna en cada fila y puede pasar de un Index Seek a un Index Scan. Alinea el tipo del parámetro con el de la columna.",
        },
        { type: "h2", text: "Fechas y horas" },
        {
          type: "list",
          items: [
            "`date` (3 bytes): solo fecha.",
            "`time(n)`: solo hora, con precisión configurable.",
            "`datetime2(n)` (6 a 8 bytes): fecha y hora con hasta 100 ns de precisión. Es el reemplazo moderno de `datetime`.",
            "`datetimeoffset(n)`: incluye el desfase horario. Útil cuando debes conservar la zona original del evento.",
            "`datetime`: heredado, precisión de unos 3 ms; evítalo en diseños nuevos.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE dbo.Pedidos (
    PedidoId     int IDENTITY(1, 1) NOT NULL CONSTRAINT PK_Pedidos PRIMARY KEY,
    ClienteId    int            NOT NULL,
    Codigo       varchar(20)    NOT NULL CONSTRAINT UQ_Pedidos_Codigo UNIQUE,
    Notas        nvarchar(500)  NULL,
    Total        decimal(19, 4) NOT NULL CONSTRAINT CK_Pedidos_Total CHECK (Total >= 0),
    CreadoEnUtc  datetime2(3)   NOT NULL CONSTRAINT DF_Pedidos_Creado DEFAULT SYSUTCDATETIME(),
    Pagado       bit            NOT NULL CONSTRAINT DF_Pedidos_Pagado DEFAULT 0,
    Metadatos    nvarchar(max)  NULL CONSTRAINT CK_Pedidos_Json CHECK (ISJSON(Metadatos) = 1)
);

-- Literales de fecha sin ambigüedad: formato ISO 8601
SELECT PedidoId, Total
FROM dbo.Pedidos
WHERE CreadoEnUtc >= '2026-01-01' AND CreadoEnUtc < '2026-02-01';`,
          caption: "Restricciones con nombre explícito: facilitan las migraciones y los mensajes de error.",
        },
        { type: "h2", text: "Identificadores y otros tipos útiles" },
        {
          type: "p",
          text: "`IDENTITY` genera enteros crecientes y es la opción más compacta para claves sustitutas. Un `SEQUENCE` es un objeto independiente que puedes compartir entre tablas o pedir por adelantado con `NEXT VALUE FOR`. `uniqueidentifier` guarda GUID de 16 bytes; si lo usas como clave clustered, prefiere `NEWSEQUENTIALID()` como valor por defecto o genera GUID ordenables en la aplicación, porque `NEWID()` es aleatorio y fragmenta el índice con divisiones de página constantes.",
        },
        {
          type: "p",
          text: "SQL Server 2022 no tiene un tipo JSON nativo (Azure SQL y SQL Server 2025 sí lo incorporan); guardas JSON en `nvarchar(max)` y lo consultas con `JSON_VALUE`, `OPENJSON` y las nuevas `JSON_OBJECT` y `JSON_ARRAY`. Para datos jerárquicos existe `hierarchyid`, y para datos espaciales `geography` y `geometry`. Por último, `rowversion` es un contador binario que cambia en cada actualización de la fila: perfecto para concurrencia optimista en APIs.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Pregúntate siempre: ¿cuál es el rango real de este dato y cómo se va a comparar? Un tipo angosto y exacto produce índices más pequeños, más filas por página y menos lecturas.",
        },
      ],
      keyTakeaways: [
        "Usa decimal para dinero y datetime2 para fechas nuevas; evita money y datetime en diseños nuevos.",
        "nvarchar almacena Unicode; los literales Unicode llevan el prefijo N.",
        "Las conversiones implícitas entre varchar y nvarchar pueden anular el uso de índices.",
        "Las claves clustered deben ser angostas, únicas y crecientes; los GUID aleatorios fragmentan.",
        "rowversion facilita la concurrencia optimista; el JSON se guarda en nvarchar(max) en la versión 2022.",
      ],
    },
    {
      slug: "sqlserver-t-sql-esencial",
      title: "T-SQL esencial: variables, lotes, TOP y manejo de errores",
      summary:
        "Variables, lotes con GO, TOP y OFFSET/FETCH, funciones nuevas de SQL Server 2022 y TRY/CATCH con THROW para escribir T-SQL robusto.",
      skillId: "sqlserver",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "T-SQL (Transact-SQL) es el dialecto de SQL de Microsoft. Incluye el SQL estándar que ya conoces y le agrega programación procedural: variables, control de flujo, manejo de errores y funciones propias. En esta lección verás las piezas que usarás en cada script y procedimiento.",
        },
        { type: "h2", text: "Lotes y variables" },
        {
          type: "p",
          text: "Un **lote** (batch) es un conjunto de instrucciones que se envían juntas al servidor. `GO` no es T-SQL: es un separador que entienden SSMS y sqlcmd para dividir el script en lotes. Las variables locales se declaran con `DECLARE`, empiezan con `@` y solo viven dentro del lote donde se declararon.",
        },
        {
          type: "code",
          lang: "sql",
          code: `DECLARE @desde date = '2026-01-01',
        @minimo decimal(19, 4) = 100,
        @total int;

SELECT @total = COUNT(*)
FROM dbo.Pedidos
WHERE CreadoEnUtc >= @desde AND Total >= @minimo;

IF @total = 0
    PRINT N'No hay pedidos grandes';
ELSE
    SELECT @total AS PedidosGrandes;
GO
-- Aquí @total ya no existe: empezó un lote nuevo`,
        },
        {
          type: "p",
          text: "`SET @x = (subconsulta)` falla si la subconsulta devuelve varias filas, mientras que `SELECT @x = col FROM ...` asigna en silencio el valor de la última fila procesada. Usa `SET` cuando esperas un solo valor y quieres que un error te avise.",
        },
        { type: "h2", text: "Limitar y paginar resultados" },
        {
          type: "p",
          text: "SQL Server no usa `LIMIT`. Para traer las primeras filas usa `TOP (n)` junto con `ORDER BY`; sin orden, cuáles filas salen no está garantizado. `TOP (n) WITH TIES` incluye las filas empatadas con la última. Para paginar, el estándar es `OFFSET ... FETCH`, que exige `ORDER BY`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Los 5 productos más caros, incluyendo empates en el quinto lugar
SELECT TOP (5) WITH TIES ProductoId, Nombre, Precio
FROM dbo.Productos
ORDER BY Precio DESC;

-- Página 3 de 20 elementos
DECLARE @pagina int = 3, @tamano int = 20;
SELECT ProductoId, Nombre
FROM dbo.Productos
ORDER BY Nombre, ProductoId
OFFSET (@pagina - 1) * @tamano ROWS FETCH NEXT @tamano ROWS ONLY;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "En tablas grandes, `OFFSET` alto se vuelve lento porque el motor debe leer y descartar todas las filas previas. Para APIs con scroll infinito usa paginación por clave (keyset): `WHERE (Nombre, Id) > (último visto)` expresado como `WHERE Nombre > @n OR (Nombre = @n AND ProductoId > @id)`.",
        },
        { type: "h2", text: "Novedades útiles de SQL Server 2022" },
        {
          type: "list",
          items: [
            "`GREATEST(a, b, ...)` y `LEAST(...)`: máximo y mínimo entre columnas de una misma fila.",
            "`DATETRUNC(month, fecha)` y `DATE_BUCKET(week, 1, fecha)`: agrupar fechas por periodo.",
            "`GENERATE_SERIES(1, 100)`: genera una secuencia de números sin tablas auxiliares.",
            "`IS [NOT] DISTINCT FROM`: comparación que trata NULL como un valor comparable.",
            "La cláusula `WINDOW` para reutilizar definiciones de ventanas en funciones como `ROW_NUMBER()` o `SUM() OVER`.",
            "`STRING_SPLIT(texto, ',', 1)` ahora devuelve la columna `ordinal` con la posición de cada elemento.",
          ],
        },
        { type: "h2", text: "Manejo de errores con TRY/CATCH" },
        {
          type: "p",
          text: "Un bloque `BEGIN TRY ... END TRY BEGIN CATCH ... END CATCH` captura errores de severidad mayor a 10 que no cierran la conexión. Dentro del `CATCH` tienes `ERROR_NUMBER()`, `ERROR_MESSAGE()`, `ERROR_LINE()` y `ERROR_PROCEDURE()`. Para relanzar el error original usa `THROW;` sin argumentos; para lanzar uno propio, `THROW 50001, N'mensaje', 1;` con un número desde 50000.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SET XACT_ABORT ON;  -- cualquier error en tiempo de ejecución deja la transacción condenada

BEGIN TRY
    BEGIN TRANSACTION;

    UPDATE dbo.Cuentas SET Saldo = Saldo - @monto WHERE CuentaId = @origen;
    IF @@ROWCOUNT = 0
        THROW 50001, N'La cuenta de origen no existe', 1;

    UPDATE dbo.Cuentas SET Saldo = Saldo + @monto WHERE CuentaId = @destino;

    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0
        ROLLBACK TRANSACTION;

    INSERT INTO dbo.ErroresLog (Numero, Mensaje, Linea)
    VALUES (ERROR_NUMBER(), ERROR_MESSAGE(), ERROR_LINE());

    THROW;  -- relanza el error al cliente con su número original
END CATCH;`,
          caption: "El patrón de transferencia que verás en casi todos los procedimientos serios.",
        },
        {
          type: "p",
          text: "`XACT_STATE()` devuelve 1 si hay una transacción activa que aún puede confirmarse, -1 si está condenada y solo admite `ROLLBACK`, y 0 si no hay transacción. Revisarlo antes de hacer rollback evita un segundo error dentro del `CATCH`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`RAISERROR` sigue existiendo, pero `THROW` es la opción recomendada en código nuevo: respeta `SET XACT_ABORT`, siempre termina el lote y conserva el número de error al relanzar. Recuerda que la instrucción anterior a `THROW` debe terminar con punto y coma.",
        },
      ],
      keyTakeaways: [
        "GO separa lotes en las herramientas cliente; las variables no sobreviven entre lotes.",
        "TOP siempre con ORDER BY; OFFSET/FETCH para paginar y keyset para tablas grandes.",
        "SQL Server 2022 agrega GREATEST, LEAST, DATETRUNC, GENERATE_SERIES e IS DISTINCT FROM.",
        "Usa SET XACT_ABORT ON, TRY/CATCH, XACT_STATE() y THROW para un manejo de errores confiable.",
      ],
    },

    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "sqlserver-merge-output-y-dml-avanzado",
      title: "MERGE, OUTPUT y modificación de datos a escala",
      summary:
        "Sincroniza tablas con MERGE, captura filas afectadas con OUTPUT, haz upserts seguros y procesa cambios masivos por lotes en SQL Server.",
      skillId: "sqlserver",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En un sistema real no solo insertas filas sueltas: sincronizas catálogos que llegan de otro sistema, cargas archivos, archivas datos antiguos y necesitas saber exactamente qué cambió. T-SQL te da dos herramientas poderosas para esto: la instrucción `MERGE` y la cláusula `OUTPUT`.",
        },
        { type: "h2", text: "La cláusula OUTPUT" },
        {
          type: "p",
          text: "`OUTPUT` funciona con `INSERT`, `UPDATE`, `DELETE` y `MERGE`, y devuelve las filas afectadas usando las pseudotablas `inserted` (valores nuevos) y `deleted` (valores anteriores). Puedes enviarlas al cliente o guardarlas con `OUTPUT ... INTO` en una tabla o variable de tabla. Así obtienes identidades generadas de muchas filas a la vez o construyes una auditoría sin triggers.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Subir precios y registrar el antes y el después
DECLARE @cambios TABLE (ProductoId int, PrecioAnterior decimal(19,4), PrecioNuevo decimal(19,4));

UPDATE dbo.Productos
SET Precio = Precio * 1.05
OUTPUT inserted.ProductoId, deleted.Precio, inserted.Precio
INTO @cambios (ProductoId, PrecioAnterior, PrecioNuevo)
WHERE CategoriaId = 7;

SELECT * FROM @cambios;

-- Insertar varias filas y recuperar sus identidades
INSERT INTO dbo.Clientes (Nombre, Email)
OUTPUT inserted.ClienteId, inserted.Email
VALUES (N'Lucía', 'lucia@ejemplo.com'), (N'Tomás', 'tomas@ejemplo.com');`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`SCOPE_IDENTITY()` solo devuelve la última identidad generada en el ámbito actual. Si insertas muchas filas, `OUTPUT inserted.Id` es la forma correcta de obtener todas.",
        },
        { type: "h2", text: "MERGE: insertar, actualizar y borrar en una sola instrucción" },
        {
          type: "p",
          text: "`MERGE` compara una tabla **destino** con un **origen** (tabla, vista, CTE o `VALUES`) usando una condición, y decide qué hacer en cada caso: `WHEN MATCHED` (existe en ambos), `WHEN NOT MATCHED BY TARGET` (solo en el origen, se inserta) y `WHEN NOT MATCHED BY SOURCE` (solo en el destino, normalmente se borra o se marca como inactivo). Debe terminar con punto y coma, y con `OUTPUT $action` sabes qué operación se aplicó a cada fila.",
        },
        {
          type: "code",
          lang: "sql",
          code: `MERGE dbo.Productos WITH (HOLDLOCK) AS destino
USING staging.ProductosProveedor AS origen
    ON destino.Sku = origen.Sku
WHEN MATCHED AND (destino.Precio <> origen.Precio OR destino.Nombre <> origen.Nombre) THEN
    UPDATE SET destino.Precio = origen.Precio,
               destino.Nombre = origen.Nombre,
               destino.ActualizadoEnUtc = SYSUTCDATETIME()
WHEN NOT MATCHED BY TARGET THEN
    INSERT (Sku, Nombre, Precio, ActualizadoEnUtc)
    VALUES (origen.Sku, origen.Nombre, origen.Precio, SYSUTCDATETIME())
WHEN NOT MATCHED BY SOURCE AND destino.Activo = 1 THEN
    UPDATE SET destino.Activo = 0
OUTPUT $action AS Accion, inserted.Sku, deleted.Precio AS PrecioAnterior, inserted.Precio AS PrecioNuevo;`,
          caption: "Sincronización de catálogo: actualiza solo lo que cambió y desactiva lo que el proveedor ya no envía.",
        },
        {
          type: "p",
          text: "Observa la condición extra en `WHEN MATCHED`: sin ella actualizarías todas las filas coincidentes aunque no cambiaran, generando log, bloqueos y disparando triggers sin motivo. Si las columnas admiten NULL, compara con `IS DISTINCT FROM` (nuevo en 2022) en lugar de `<>`, porque `NULL <> 5` no es verdadero.",
        },
        { type: "h2", text: "Cuidados con MERGE" },
        {
          type: "list",
          items: [
            "**Concurrencia:** sin la pista `HOLDLOCK` (equivalente a SERIALIZABLE sobre el destino), dos sesiones pueden decidir a la vez que una fila no existe e insertarla dos veces, provocando violaciones de clave única.",
            "**Origen con duplicados:** si dos filas del origen coinciden con la misma fila destino, `MERGE` falla con un error. Deduplica el origen antes.",
            "**Historial de bugs:** `MERGE` tuvo errores conocidos con índices filtrados y vistas indexadas. Muchos equipos prefieren un `UPDATE` seguido de un `INSERT ... WHERE NOT EXISTS` dentro de una transacción para upserts de una sola fila.",
            "**Triggers:** se disparan una vez por cada tipo de acción, no por fila.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Upsert de una fila sin MERGE, seguro ante concurrencia
BEGIN TRANSACTION;

UPDATE dbo.Inventario WITH (UPDLOCK, SERIALIZABLE)
SET Cantidad = Cantidad + @cantidad
WHERE ProductoId = @productoId;

IF @@ROWCOUNT = 0
    INSERT INTO dbo.Inventario (ProductoId, Cantidad) VALUES (@productoId, @cantidad);

COMMIT TRANSACTION;`,
        },
        { type: "h2", text: "Cambios masivos por lotes" },
        {
          type: "p",
          text: "Un `DELETE` de 50 millones de filas en una sola transacción hace crecer el log, bloquea la tabla por escalamiento y, si falla, el rollback tarda tanto como el borrado. Divide el trabajo en lotes con `TOP`: cada lote es una transacción corta que libera bloqueos y permite que el log se reutilice.",
        },
        {
          type: "code",
          lang: "sql",
          code: `DECLARE @filas int = 1;
WHILE @filas > 0
BEGIN
    DELETE TOP (5000) FROM dbo.EventosLog
    WHERE CreadoEnUtc < DATEADD(day, -90, SYSUTCDATETIME());
    SET @filas = @@ROWCOUNT;
END;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mantén cada lote por debajo de unos 5.000 bloqueos para reducir la probabilidad de escalamiento de bloqueos a nivel de tabla, y asegúrate de que el filtro use un índice para que cada iteración no recorra toda la tabla.",
        },
      ],
      keyTakeaways: [
        "OUTPUT expone las pseudotablas inserted y deleted en INSERT, UPDATE, DELETE y MERGE.",
        "MERGE combina inserción, actualización y borrado; termina con punto y coma y usa $action para auditar.",
        "Usa HOLDLOCK en MERGE o UPDLOCK con SERIALIZABLE en upserts manuales para evitar duplicados.",
        "Filtra WHEN MATCHED para no actualizar filas que no cambiaron.",
        "Procesa cambios masivos en lotes con TOP para controlar el log y los bloqueos.",
      ],
    },
    {
      slug: "sqlserver-indices-clustered-nonclustered-columnstore",
      title: "Índices en SQL Server: clustered, nonclustered, INCLUDE y columnstore",
      summary:
        "Cómo funcionan los índices B-tree y columnstore en SQL Server, cuándo usar columnas incluidas e índices filtrados y cómo evitar Key Lookups.",
      skillId: "sqlserver",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los índices son la herramienta de rendimiento más importante que tienes. Un buen índice convierte una lectura de millones de páginas en una de cuatro; uno de más ralentiza cada escritura y consume memoria. Para diseñarlos bien necesitas saber cómo los organiza SQL Server por dentro.",
        },
        { type: "h2", text: "Índice clustered: la tabla misma" },
        {
          type: "p",
          text: "Un índice **clustered** ordena físicamente (a nivel lógico de páginas) las filas de la tabla según su clave. Es un árbol B+ cuyas hojas son las filas completas, por eso solo puede haber uno por tabla. Una tabla sin índice clustered se llama **heap**. Por defecto, la `PRIMARY KEY` crea un índice clustered, pero no tiene por qué ser así: la clave primaria es una restricción lógica y el clustered es una decisión física.",
        },
        {
          type: "list",
          items: [
            "**Angosta:** su valor se copia en cada índice nonclustered como localizador de fila.",
            "**Única:** si no lo es, SQL Server agrega un uniquificador interno de 4 bytes.",
            "**Estática:** cambiar la clave mueve la fila y actualiza todos los índices.",
            "**Creciente:** `IDENTITY` o fechas de inserción evitan divisiones de página en medio del índice.",
          ],
        },
        { type: "h2", text: "Índices nonclustered y Key Lookup" },
        {
          type: "p",
          text: "Un índice **nonclustered** es una estructura aparte con las columnas clave ordenadas y, en cada hoja, un puntero a la fila: la clave clustered (o un RID si la tabla es un heap). Si la consulta necesita columnas que no están en el índice, el motor hace un **Key Lookup** por cada fila encontrada para buscarlas en el índice clustered. Con pocas filas no importa; con miles, el optimizador suele preferir escanear toda la tabla.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Consulta frecuente de la API
SELECT PedidoId, CreadoEnUtc, Total
FROM dbo.Pedidos
WHERE ClienteId = @clienteId AND Estado = 'pagado'
ORDER BY CreadoEnUtc DESC;

-- Índice que la cubre por completo: búsqueda por igualdad, orden y columnas incluidas
CREATE NONCLUSTERED INDEX IX_Pedidos_Cliente_Estado_Fecha
ON dbo.Pedidos (ClienteId, Estado, CreadoEnUtc DESC)
INCLUDE (Total)
WITH (ONLINE = ON, DATA_COMPRESSION = PAGE);`,
          caption: "PedidoId no hace falta incluirlo: es la clave clustered y ya viaja en cada hoja.",
        },
        {
          type: "p",
          text: "Las columnas de `INCLUDE` solo se guardan en el nivel hoja: no sirven para buscar ni ordenar, pero evitan el Key Lookup y no engordan los niveles intermedios del árbol. Un índice que contiene todas las columnas que pide la consulta se llama **índice de cobertura**. Para el orden de las claves, piensa así: primero columnas de igualdad, después la de rango u orden. Un índice en `(A, B)` sirve para filtrar por `A` o por `A y B`, pero no por `B` sola.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las funciones sobre columnas indexadas rompen la búsqueda: `WHERE YEAR(CreadoEnUtc) = 2026` obliga a escanear. Escribe predicados SARGables: `WHERE CreadoEnUtc >= '2026-01-01' AND CreadoEnUtc < '2027-01-01'`.",
        },
        { type: "h2", text: "Índices filtrados y únicos" },
        {
          type: "p",
          text: "Un índice filtrado incluye solo las filas que cumplen un `WHERE`. Es ideal para estados minoritarios (pedidos pendientes) o para unicidad condicional, por ejemplo un email único solo entre usuarios activos. Ten en cuenta que, con consultas parametrizadas, el optimizador puede no usarlo si no puede probar que el parámetro cae dentro del filtro.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE UNIQUE NONCLUSTERED INDEX UX_Usuarios_Email_Activos
ON dbo.Usuarios (Email)
WHERE EliminadoEnUtc IS NULL;`,
        },
        { type: "h2", text: "Columnstore: analítica a gran escala" },
        {
          type: "p",
          text: "Un índice **columnstore** guarda los datos por columna en lugar de por fila, comprimidos en grupos de filas (rowgroups) de hasta unas 1.048.576 filas. Las consultas analíticas que leen pocas columnas de muchas filas leen una fracción de los datos y se ejecutan en **batch mode**, procesando bloques de unas 900 filas por operación. Las inserciones pequeñas van primero a un delta store en formato de filas, que luego se comprime. SQL Server 2022 mejoró la eliminación de segmentos para columnas de texto y fecha mediante ordenamiento.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Tabla de hechos para reportes
CREATE CLUSTERED COLUMNSTORE INDEX CCI_Ventas ON dbo.HechosVentas
WITH (MAXDOP = 4);

-- Análisis operacional en tiempo real sobre una tabla OLTP
CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_Pedidos_Analitica
ON dbo.Pedidos (ClienteId, Estado, CreadoEnUtc, Total);`,
        },
        { type: "h2", text: "Mantenimiento con criterio" },
        {
          type: "p",
          text: "Cada índice cuesta en escrituras, espacio y tiempo de mantenimiento. Revisa `sys.dm_db_index_usage_stats` para encontrar índices que nadie lee y `sys.dm_db_missing_index_details` como pista, no como orden, de índices faltantes. La fragmentación importa mucho menos en almacenamiento SSD que en discos mecánicos; mantener las **estadísticas** actualizadas suele tener más impacto que reconstruir índices cada noche.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de crear un índice nuevo, busca si puedes ampliar uno existente. Dos índices en `(ClienteId)` y `(ClienteId, Estado)` son redundantes: el segundo cubre al primero.",
        },
      ],
      keyTakeaways: [
        "El índice clustered es la tabla; su clave debe ser angosta, única, estática y creciente.",
        "Los nonclustered guardan la clave clustered; si faltan columnas se produce un Key Lookup.",
        "INCLUDE agrega columnas solo en las hojas para lograr índices de cobertura.",
        "Orden de claves: igualdad primero, luego rango u orden; mantén los predicados SARGables.",
        "Columnstore y batch mode aceleran la analítica sobre grandes volúmenes.",
      ],
    },
    {
      slug: "sqlserver-procedimientos-almacenados-y-funciones",
      title: "Procedimientos almacenados, funciones y SQL dinámico seguro",
      summary:
        "Crea procedimientos almacenados robustos, elige entre funciones escalares, inline y multi-statement, y ejecuta SQL dinámico seguro con sp_executesql.",
      skillId: "sqlserver",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los procedimientos almacenados encapsulan lógica en el servidor: reducen viajes de red, permiten conceder permisos de ejecución sin dar acceso a las tablas y sus planes se reutilizan. Las funciones, en cambio, se usan dentro de consultas, y elegir el tipo equivocado es una de las causas clásicas de lentitud en SQL Server.",
        },
        { type: "h2", text: "Anatomía de un buen procedimiento" },
        {
          type: "code",
          lang: "sql",
          code: `CREATE OR ALTER PROCEDURE dbo.usp_CrearPedido
    @ClienteId  int,
    @Lineas     dbo.LineaPedidoTipo READONLY,   -- parámetro con valor de tabla (TVP)
    @PedidoId   int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    IF NOT EXISTS (SELECT 1 FROM @Lineas)
        THROW 50010, N'El pedido debe tener al menos una línea', 1;

    BEGIN TRY
        BEGIN TRANSACTION;

        INSERT INTO dbo.Pedidos (ClienteId, Total)
        SELECT @ClienteId, SUM(Cantidad * PrecioUnitario) FROM @Lineas;

        SET @PedidoId = SCOPE_IDENTITY();

        INSERT INTO dbo.LineasPedido (PedidoId, ProductoId, Cantidad, PrecioUnitario)
        SELECT @PedidoId, ProductoId, Cantidad, PrecioUnitario FROM @Lineas;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH;
END;`,
          caption: "El tipo de tabla se crea antes con CREATE TYPE dbo.LineaPedidoTipo AS TABLE (...).",
        },
        {
          type: "list",
          items: [
            "`CREATE OR ALTER` permite desplegar el mismo script de forma idempotente y conserva los permisos.",
            "`SET NOCOUNT ON` suprime los mensajes de filas afectadas, que algunos drivers interpretan como resultados.",
            "Los **TVP** permiten enviar muchas filas en una sola llamada en lugar de cientos de `INSERT`.",
            "Los parámetros `OUTPUT` devuelven valores escalares; para conjuntos usa un `SELECT` final.",
            "Evita el prefijo `sp_` en tus procedimientos: SQL Server los busca primero en `master`.",
          ],
        },
        { type: "h2", text: "Tipos de funciones" },
        {
          type: "p",
          text: "Las **funciones escalares** devuelven un valor. Históricamente se ejecutaban fila por fila, impedían el paralelismo y ocultaban su costo en el plan. Desde SQL Server 2019 existe el **inlining de UDF escalares**, que las convierte en expresiones dentro del plan cuando cumplen ciertos requisitos, pero muchas no califican (por ejemplo, si usan `GETDATE()` o bucles).",
        },
        {
          type: "p",
          text: "Las **funciones con valor de tabla inline** (iTVF) contienen un único `SELECT` y el optimizador las expande como si fueran una vista parametrizada: es el tipo de función más eficiente. Las **multi-statement TVF** llenan una variable de tabla paso a paso; desde 2017 tienen ejecución intercalada para estimar mejor sus filas, pero siguen siendo una caja negra para el optimizador.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Función inline: el optimizador la integra en el plan de quien la usa
CREATE OR ALTER FUNCTION dbo.fn_PedidosRecientes (@ClienteId int, @Dias int)
RETURNS TABLE
AS
RETURN
    SELECT PedidoId, CreadoEnUtc, Total
    FROM dbo.Pedidos
    WHERE ClienteId = @ClienteId
      AND CreadoEnUtc >= DATEADD(day, -@Dias, SYSUTCDATETIME());
GO

SELECT c.Nombre, r.PedidoId, r.Total
FROM dbo.Clientes AS c
CROSS APPLY dbo.fn_PedidosRecientes(c.ClienteId, 30) AS r
WHERE c.Pais = 'MX';`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si tienes una función escalar lenta usada en un `SELECT` sobre millones de filas, reescríbela como iTVF y úsala con `CROSS APPLY`. Suele ser la optimización con mejor relación esfuerzo y beneficio.",
        },
        { type: "h2", text: "SQL dinámico sin inyección" },
        {
          type: "p",
          text: "A veces necesitas construir la consulta en tiempo de ejecución, por ejemplo para filtros opcionales u orden dinámico. Nunca concatenes valores del usuario: usa `sp_executesql` con parámetros, y para nombres de objetos (columnas, tablas) valida contra una lista permitida y envuélvelos con `QUOTENAME`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `DECLARE @sql nvarchar(max) = N'SELECT ProductoId, Nombre, Precio FROM dbo.Productos WHERE 1 = 1';
IF @nombre IS NOT NULL SET @sql += N' AND Nombre LIKE @nombre + N''%''';
IF @precioMax IS NOT NULL SET @sql += N' AND Precio <= @precioMax';

IF @ordenarPor NOT IN (N'Nombre', N'Precio') SET @ordenarPor = N'Nombre';
SET @sql += N' ORDER BY ' + QUOTENAME(@ordenarPor) + N';';

EXEC sys.sp_executesql @sql,
     N'@nombre nvarchar(100), @precioMax decimal(19,4)',
     @nombre = @nombre, @precioMax = @precioMax;`,
          caption: "Los valores viajan como parámetros; solo el nombre de la columna se interpola, validado y con QUOTENAME.",
        },
        {
          type: "p",
          text: "Este patrón también resuelve el problema de las consultas tipo «búsqueda universal» con `WHERE (@x IS NULL OR Col = @x)`, que generan un único plan mediocre para todas las combinaciones. Con SQL dinámico parametrizado obtienes un plan por combinación de filtros, cada uno reutilizable. Otra alternativa es agregar `OPTION (RECOMPILE)`, a costa de compilar en cada ejecución.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un procedimiento no es seguro por el solo hecho de ser procedimiento: si dentro concatena parámetros en un `EXEC(@sql)`, la inyección sigue siendo posible.",
        },
      ],
      keyTakeaways: [
        "Usa CREATE OR ALTER, SET NOCOUNT ON, SET XACT_ABORT ON y TRY/CATCH en tus procedimientos.",
        "Los TVP envían conjuntos de filas en una sola llamada.",
        "Las funciones inline con valor de tabla son las más eficientes; las escalares pueden ser un cuello de botella.",
        "Para SQL dinámico usa sp_executesql con parámetros y QUOTENAME con listas permitidas.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "sqlserver-planes-de-ejecucion-y-query-store",
      title: "Planes de ejecución, parameter sniffing y Query Store",
      summary:
        "Lee planes de ejecución de SQL Server, entiende el parameter sniffing y usa Query Store y las mejoras de SQL Server 2022 para corregir regresiones.",
      skillId: "sqlserver",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando una consulta es lenta, adivinar es caro. El plan de ejecución te dice exactamente qué decidió el optimizador, cuántas filas esperaba y cuántas encontró de verdad. Query Store guarda esa historia en el tiempo para que puedas comparar el antes y el después de un cambio.",
        },
        { type: "h2", text: "Cómo se genera un plan" },
        {
          type: "p",
          text: "El optimizador de SQL Server está basado en costos: explora planes alternativos y estima el costo de cada uno usando **estadísticas**, histogramas de hasta 200 pasos que describen la distribución de valores de una columna. Si las estadísticas están desactualizadas o la estimación de cardinalidad falla, elige mal el tipo de join, el orden de las tablas o la memoria que reserva para ordenamientos y hashes.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SET STATISTICS IO, TIME ON;

SELECT c.Nombre, SUM(p.Total) AS Total
FROM dbo.Clientes AS c
JOIN dbo.Pedidos  AS p ON p.ClienteId = c.ClienteId
WHERE p.CreadoEnUtc >= '2026-06-01'
GROUP BY c.Nombre;

-- En la pestaña Mensajes verás, por tabla:
-- Table 'Pedidos'. Scan count 1, logical reads 18432, physical reads 0 ...
-- SQL Server Execution Times: CPU time = 250 ms, elapsed time = 310 ms.`,
          caption: "Las lecturas lógicas son la métrica más estable para comparar dos versiones de una consulta.",
        },
        { type: "h2", text: "Qué buscar en un plan" },
        {
          type: "list",
          items: [
            "**Filas estimadas vs. reales:** una diferencia de 10 veces o más es la pista principal de un mal plan.",
            "**Index Scan donde esperabas Seek:** predicados no SARGables, conversiones implícitas o falta de índice.",
            "**Key Lookup con muchas ejecuciones:** candidato a un índice con `INCLUDE`.",
            "**Advertencias:** símbolos amarillos por conversiones implícitas, derrames a tempdb (spills) en Sort o Hash Match, o falta de estadísticas.",
            "**Tipo de join:** Nested Loops es bueno para pocas filas externas; Hash Match para conjuntos grandes sin orden; Merge Join cuando ambas entradas ya vienen ordenadas.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "El plan estimado (Ctrl+L en SSMS) no ejecuta la consulta; el plan real (Ctrl+M) la ejecuta y agrega filas reales, memoria concedida y tiempos por operador. Para diagnosticar, siempre que puedas usa el plan real.",
        },
        { type: "h2", text: "Parameter sniffing" },
        {
          type: "p",
          text: "Al compilar un procedimiento, SQL Server «olfatea» los valores de los parámetros de la primera ejecución y optimiza para ellos. Si el primer cliente tiene 3 pedidos, el plan elige Nested Loops con Key Lookup; cuando luego llega el cliente corporativo con 2 millones de pedidos, ese mismo plan es desastroso. El problema no es el sniffing en sí, que normalmente ayuda, sino la distribución muy desigual de los datos.",
        },
        {
          type: "list",
          items: [
            "**Parameter Sensitive Plan optimization (PSP)**, nueva en SQL Server 2022 con compatibilidad 160: guarda hasta tres variantes de plan según la cardinalidad del valor del parámetro.",
            "`OPTION (RECOMPILE)`: plan óptimo para cada ejecución a cambio de CPU de compilación.",
            "`OPTION (OPTIMIZE FOR (@ClienteId UNKNOWN))`: usa la densidad promedio en lugar del valor concreto.",
            "Forzar un plan bueno conocido con Query Store.",
          ],
        },
        { type: "h2", text: "Query Store: la caja negra de tu base" },
        {
          type: "p",
          text: "Query Store captura los textos de las consultas, sus planes y estadísticas de ejecución (duración, CPU, lecturas, esperas) agregadas por intervalos. En SQL Server 2022 está activado por defecto en las bases nuevas. Con sus informes en SSMS identificas consultas con regresión, las que más recursos consumen y las que tienen planes inestables.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER DATABASE Tienda SET QUERY_STORE = ON
    (OPERATION_MODE = READ_WRITE, QUERY_CAPTURE_MODE = AUTO, MAX_STORAGE_SIZE_MB = 2048);

-- Las 10 consultas con más CPU total en las últimas 24 horas
SELECT TOP (10) q.query_id, p.plan_id,
       SUM(rs.count_executions) AS ejecuciones,
       SUM(rs.avg_cpu_time * rs.count_executions) / 1000 AS cpu_total_ms,
       MAX(qt.query_sql_text) AS texto
FROM sys.query_store_runtime_stats AS rs
JOIN sys.query_store_plan AS p ON p.plan_id = rs.plan_id
JOIN sys.query_store_query AS q ON q.query_id = p.query_id
JOIN sys.query_store_query_text AS qt ON qt.query_text_id = q.query_text_id
WHERE rs.last_execution_time >= DATEADD(hour, -24, SYSUTCDATETIME())
GROUP BY q.query_id, p.plan_id
ORDER BY cpu_total_ms DESC;

-- Forzar el plan que funcionaba bien
EXEC sys.sp_query_store_force_plan @query_id = 4711, @plan_id = 52;

-- SQL Server 2022: aplicar una pista sin tocar el código de la aplicación
EXEC sys.sp_query_store_set_hints @query_id = 4711, @query_hints = N'OPTION (MAXDOP 2)';`,
        },
        {
          type: "p",
          text: "Las **Query Store hints** son especialmente valiosas cuando el SQL lo genera un ORM o una aplicación de terceros que no puedes modificar. Además, SQL Server 2022 usa Query Store como base del **feedback** automático: corrige concesiones de memoria (memory grant feedback persistente), el grado de paralelismo (DOP feedback) y el modelo de estimación de cardinalidad (CE feedback) a partir de ejecuciones anteriores.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Forzar un plan es un parche, no una solución: si luego eliminas el índice que el plan usa, el forzado falla. Documenta cada plan forzado y revisa periódicamente `sys.query_store_plan` donde `is_forced_plan = 1`.",
        },
      ],
      keyTakeaways: [
        "El optimizador se basa en costos y estadísticas; filas estimadas muy distintas de las reales indican un mal plan.",
        "Usa SET STATISTICS IO y el plan real para medir; las lecturas lógicas comparan versiones de forma estable.",
        "El parameter sniffing causa problemas con datos desiguales; PSP en SQL Server 2022 lo mitiga.",
        "Query Store guarda historial de planes, permite forzarlos y aplicar hints sin cambiar código.",
      ],
    },
    {
      slug: "sqlserver-transacciones-aislamiento-y-snapshot",
      title: "Transacciones, niveles de aislamiento y snapshot",
      summary:
        "ACID en SQL Server, los cinco niveles de aislamiento, RCSI y SNAPSHOT con versionado de filas, y cómo elegir el adecuado para tu aplicación.",
      skillId: "sqlserver",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Una transacción agrupa operaciones que deben ocurrir todas o ninguna. Pero la pregunta difícil no es la atomicidad, sino qué ve cada transacción de las demás mientras se ejecutan a la vez. Eso lo decide el **nivel de aislamiento**, y elegirlo bien es la diferencia entre una aplicación correcta y una que pierde dinero en silencio bajo carga.",
        },
        { type: "h2", text: "Transacciones en SQL Server" },
        {
          type: "p",
          text: "Por defecto SQL Server trabaja en modo **autocommit**: cada instrucción es su propia transacción. Con `BEGIN TRANSACTION` abres una explícita que termina con `COMMIT` o `ROLLBACK`. Las transacciones anidadas no existen de verdad: un `BEGIN TRAN` interno solo incrementa `@@TRANCOUNT`, y un `ROLLBACK` en cualquier nivel deshace todo. Para deshacer parcialmente usa `SAVE TRANSACTION punto`.",
        },
        { type: "h2", text: "Fenómenos de concurrencia" },
        {
          type: "list",
          items: [
            "**Lectura sucia:** lees datos que otra transacción todavía no confirmó y que podría deshacer.",
            "**Lectura no repetible:** lees una fila dos veces y su valor cambió entre ambas lecturas.",
            "**Fantasmas:** repites una consulta por rango y aparecen filas nuevas.",
            "**Actualización perdida:** dos transacciones leen el mismo saldo y ambas escriben un valor calculado a partir de él; una sobrescribe a la otra.",
          ],
        },
        { type: "h2", text: "Los niveles de aislamiento" },
        {
          type: "list",
          items: [
            "`READ UNCOMMITTED` (equivale a `NOLOCK`): permite lecturas sucias y también leer filas dos veces o saltarse filas durante divisiones de página. Casi nunca es buena idea.",
            "`READ COMMITTED` (por defecto en SQL Server instalado): sin lecturas sucias; los lectores toman bloqueos compartidos breves y esperan a los escritores.",
            "`REPEATABLE READ`: mantiene los bloqueos compartidos hasta el final; impide lecturas no repetibles pero no fantasmas.",
            "`SERIALIZABLE`: bloquea rangos de claves; impide fantasmas. Es el más estricto y el que más bloquea.",
            "`SNAPSHOT`: cada transacción ve una foto consistente de los datos tal como estaban al iniciar, sin bloquear a los escritores.",
          ],
        },
        { type: "h2", text: "Versionado de filas: RCSI y SNAPSHOT" },
        {
          type: "p",
          text: "Con versionado de filas, cuando alguien modifica una fila, SQL Server guarda la versión anterior en el **almacén de versiones** (en tempdb o, si activas Accelerated Database Recovery, en la propia base). Los lectores leen la versión confirmada que les corresponde en lugar de esperar. Hay dos variantes:",
        },
        {
          type: "list",
          items: [
            "**READ COMMITTED SNAPSHOT (RCSI):** cambia el comportamiento de `READ COMMITTED` para toda la base. Cada **instrucción** ve los datos confirmados al momento de empezar. Azure SQL Database lo trae activado por defecto.",
            "**SNAPSHOT:** la **transacción completa** ve los datos al momento de su primera lectura. Si intenta modificar una fila que otra transacción cambió después, recibe el error de conflicto de actualización 3960 y debe reintentar.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Activar RCSI (requiere que no haya otras conexiones activas en la base)
ALTER DATABASE Tienda SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;

-- Permitir SNAPSHOT para quien lo pida explícitamente
ALTER DATABASE Tienda SET ALLOW_SNAPSHOT_ISOLATION ON;

-- Reporte consistente de varias consultas sin bloquear a nadie
SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
BEGIN TRANSACTION;
    SELECT SUM(Total) FROM dbo.Pedidos WHERE CreadoEnUtc >= '2026-12-01';
    SELECT COUNT(*)  FROM dbo.LineasPedido;   -- ve exactamente el mismo momento
COMMIT TRANSACTION;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "RCSI no previene actualizaciones perdidas. Si lees un saldo y luego lo actualizas con el valor calculado en la aplicación, otra transacción pudo cambiarlo entre medio. Haz la operación atómica (`UPDATE ... SET Saldo = Saldo - @monto WHERE Saldo >= @monto`), usa `UPDLOCK` al leer o concurrencia optimista con `rowversion`.",
        },
        { type: "h2", text: "Concurrencia optimista con rowversion" },
        {
          type: "code",
          lang: "sql",
          code: `-- La API leyó la fila junto con su versión y ahora intenta guardar
UPDATE dbo.Productos
SET Precio = @nuevoPrecio
WHERE ProductoId = @id AND Version = @versionLeida;   -- Version es rowversion

IF @@ROWCOUNT = 0
    THROW 50409, N'El producto fue modificado por otra persona; recarga e intenta de nuevo', 1;`,
          caption: "Entity Framework Core implementa este patrón con un token de concurrencia.",
        },
        { type: "h2", text: "Cómo elegir" },
        {
          type: "p",
          text: "Para la mayoría de aplicaciones OLTP modernas, **RCSI** es el mejor punto de partida: elimina casi todos los bloqueos entre lectores y escritores sin cambiar código. A cambio, aumenta el uso de tempdb y agrega 14 bytes por fila modificada para el puntero de versión. Usa `SNAPSHOT` para reportes que necesitan consistencia entre varias consultas, y reserva `SERIALIZABLE` (o pistas puntuales como `UPDLOCK, HOLDLOCK`) para invariantes del tipo «verificar que no existe y luego insertar».",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mantén las transacciones cortas: nunca esperes una respuesta del usuario ni llames a una API externa con una transacción abierta. Una transacción larga retiene bloqueos y además impide limpiar el almacén de versiones.",
        },
      ],
      keyTakeaways: [
        "READ COMMITTED es el nivel por defecto; con RCSI los lectores no bloquean a los escritores.",
        "SNAPSHOT da consistencia a nivel de transacción y puede fallar con conflictos de actualización (error 3960).",
        "NOLOCK no es una optimización inocente: puede devolver filas duplicadas, faltantes o sin confirmar.",
        "Ningún nivel basado en versiones evita las actualizaciones perdidas por sí solo: usa operaciones atómicas o rowversion.",
        "Las transacciones deben ser cortas y no esperar al usuario ni a servicios externos.",
      ],
    },
    {
      slug: "sqlserver-bloqueos-bloqueos-en-cadena-y-deadlocks",
      title: "Bloqueos, bloqueos en cadena y deadlocks",
      summary:
        "Modos de bloqueo, escalamiento, cómo diagnosticar bloqueos en cadena con DMVs y cómo prevenir y analizar deadlocks en SQL Server.",
      skillId: "sqlserver",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando los usuarios dicen que «la base está lenta» a una hora concreta, muchas veces no es falta de CPU ni de índices: son sesiones esperando a que otra libere un bloqueo. Saber leer quién bloquea a quién es una habilidad que te convierte en la persona a la que llaman durante los incidentes.",
        },
        { type: "h2", text: "Recursos y modos de bloqueo" },
        {
          type: "p",
          text: "SQL Server bloquea recursos a distintos niveles de granularidad: fila (`KEY` en índices o `RID` en heaps), página, objeto (tabla) y base de datos. Antes de bloquear una fila pone **bloqueos de intención** en la página y la tabla para que nadie bloquee la tabla completa sin enterarse.",
        },
        {
          type: "list",
          items: [
            "**S (compartido):** lectura. Compatible con otros S.",
            "**U (actualización):** se toma al buscar la fila que se va a modificar; solo una sesión puede tenerlo y evita el deadlock clásico de dos lectores que quieren convertir a X.",
            "**X (exclusivo):** escritura. Incompatible con todo, salvo lectores con versionado de filas.",
            "**IS, IX, SIX:** bloqueos de intención en niveles superiores.",
            "**Sch-S y Sch-M:** estabilidad y modificación de esquema. Un `ALTER TABLE` necesita Sch-M y espera a todas las consultas en curso.",
          ],
        },
        {
          type: "p",
          text: "Cuando una sola instrucción acumula alrededor de 5.000 bloqueos sobre un mismo objeto, SQL Server intenta el **escalamiento de bloqueos** a nivel de tabla para ahorrar memoria. Eso es eficiente para el proceso que escala, pero bloquea a todos los demás. Se controla por tabla con `ALTER TABLE ... SET (LOCK_ESCALATION = AUTO | TABLE | DISABLE)`, aunque la mejor medida suele ser trabajar en lotes más pequeños.",
        },
        { type: "h2", text: "Diagnosticar bloqueos en cadena" },
        {
          type: "code",
          lang: "sql",
          code: `-- ¿Quién espera, a quién y por qué?
SELECT r.session_id,
       r.blocking_session_id,
       r.wait_type,
       r.wait_time / 1000.0 AS espera_seg,
       DB_NAME(r.database_id) AS base,
       SUBSTRING(t.text, r.statement_start_offset / 2 + 1,
           (CASE r.statement_end_offset WHEN -1 THEN DATALENGTH(t.text)
                 ELSE r.statement_end_offset END - r.statement_start_offset) / 2 + 1) AS instruccion
FROM sys.dm_exec_requests AS r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) AS t
WHERE r.blocking_session_id <> 0;

-- La sesión que encabeza la cadena puede estar inactiva con una transacción abierta
SELECT s.session_id, s.status, s.open_transaction_count, s.program_name, s.last_request_end_time
FROM sys.dm_exec_sessions AS s
WHERE s.open_transaction_count > 0;`,
        },
        {
          type: "p",
          text: "Un patrón muy frecuente: la sesión que bloquea está en estado `sleeping` con `open_transaction_count = 1`. Es una aplicación que abrió una transacción, hizo un cambio y nunca confirmó, quizá por un error no manejado o un pool de conexiones que devolvió la conexión sin limpiar. Tipos de espera como `LCK_M_S`, `LCK_M_U` o `LCK_M_X` indican espera por bloqueos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Configura el umbral `blocked process threshold` (por ejemplo 10 segundos) y captura el evento `blocked_process_report` con Extended Events. Así tendrás evidencia de bloqueos largos aunque nadie estuviera mirando cuando ocurrieron.",
        },
        { type: "h2", text: "Deadlocks" },
        {
          type: "p",
          text: "Un **deadlock** ocurre cuando dos sesiones se esperan mutuamente: A tiene la fila 1 y quiere la 2; B tiene la 2 y quiere la 1. Ninguna puede avanzar. El monitor de deadlocks de SQL Server lo detecta en segundos, elige una **víctima** (normalmente la más barata de deshacer, o según `SET DEADLOCK_PRIORITY`) y la cancela con el error **1205**. La otra continúa.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Los deadlocks recientes ya se capturan en la sesión system_health
SELECT xed.value('@timestamp', 'datetime2') AS momento,
       xed.query('.') AS grafo_xml
FROM (
    SELECT CAST(target_data AS xml) AS datos
    FROM sys.dm_xe_session_targets AS st
    JOIN sys.dm_xe_sessions AS s ON s.address = st.event_session_address
    WHERE s.name = 'system_health' AND st.target_name = 'ring_buffer'
) AS x
CROSS APPLY x.datos.nodes('//RingBufferTarget/event[@name="xml_deadlock_report"]') AS e(xed);`,
          caption: "Abre el XML en SSMS como archivo .xdl para ver el grafo del deadlock.",
        },
        {
          type: "list",
          items: [
            "**Accede a las tablas en el mismo orden** en todos los procedimientos.",
            "**Mantén transacciones cortas** y con índices adecuados: menos filas tocadas implica menos bloqueos.",
            "**Activa RCSI** para eliminar los deadlocks entre lectores y escritores.",
            "**Reintenta** en la aplicación ante el error 1205: es un error transitorio por definición.",
          ],
        },
        {
          type: "code",
          lang: "csharp",
          code: `// Reintento con backoff ante deadlock (1205) usando Microsoft.Data.SqlClient
for (var intento = 1; ; intento++)
{
    try
    {
        await ejecutarTransaccionAsync();
        break;
    }
    catch (SqlException ex) when (ex.Number == 1205 && intento < 3)
    {
        await Task.Delay(TimeSpan.FromMilliseconds(100 * intento));
    }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Matar la sesión que bloquea con `KILL` provoca un rollback que puede tardar tanto como el trabajo hecho. Úsalo solo cuando entiendas qué está haciendo esa sesión y qué impacto tiene deshacerla.",
        },
      ],
      keyTakeaways: [
        "Los bloqueos de intención protegen la jerarquía fila, página y tabla.",
        "El escalamiento ocurre alrededor de 5.000 bloqueos por instrucción; trabaja en lotes para evitarlo.",
        "Usa sys.dm_exec_requests y sys.dm_exec_sessions para encontrar la cabeza de la cadena de bloqueo.",
        "Los deadlocks se resuelven eligiendo una víctima con el error 1205; la aplicación debe reintentar.",
        "Acceder a los objetos en el mismo orden y activar RCSI previene la mayoría de deadlocks.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "sqlserver-seguridad-logins-rls-always-encrypted",
      title: "Seguridad en SQL Server: logins, roles, RLS y Always Encrypted",
      summary:
        "Logins y usuarios, roles y permisos mínimos, Row-Level Security, Dynamic Data Masking, TDE y Always Encrypted para proteger datos en SQL Server.",
      skillId: "sqlserver",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La base de datos es donde viven los datos que más valen. La seguridad en SQL Server se construye por capas: quién puede conectarse, qué puede hacer cada identidad, qué filas puede ver y cómo están protegidos los datos en disco, en tránsito y en memoria.",
        },
        { type: "h2", text: "Logins, usuarios y esquemas" },
        {
          type: "p",
          text: "Un **login** es una identidad a nivel de instancia (vive en `master`) que permite conectarse: autenticación de Windows, Microsoft Entra ID o autenticación de SQL con contraseña. Un **usuario** es una identidad dentro de una base de datos, normalmente asociada a un login. Las bases **contenidas** permiten usuarios con contraseña propia sin login, lo que facilita mover la base entre servidores y es el modelo de Azure SQL Database.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Login de la aplicación (en producción prefiere Entra ID o identidades administradas)
CREATE LOGIN app_tienda WITH PASSWORD = N'Usa.Un.Gestor.De.Secretos.2026!', CHECK_POLICY = ON;

USE Tienda;
CREATE USER app_tienda FOR LOGIN app_tienda WITH DEFAULT_SCHEMA = ventas;

-- Rol propio con permisos mínimos: ejecutar procedimientos del esquema ventas
CREATE ROLE rol_api;
GRANT EXECUTE ON SCHEMA::ventas TO rol_api;
GRANT SELECT  ON SCHEMA::catalogo TO rol_api;
DENY  SELECT  ON OBJECT::ventas.Tarjetas TO rol_api;
ALTER ROLE rol_api ADD MEMBER app_tienda;`,
        },
        {
          type: "list",
          items: [
            "**Roles fijos de servidor:** `sysadmin` puede todo; nadie de la aplicación debería pertenecer a él.",
            "**Roles fijos de base:** `db_owner`, `db_datareader`, `db_datawriter`, `db_ddladmin`. Son cómodos pero amplios.",
            "**Roles propios + esquemas:** la forma escalable. Concedes permisos sobre un esquema completo y agregas miembros al rol.",
            "`DENY` prevalece sobre `GRANT`; `REVOKE` solo quita un permiso concedido o denegado previamente.",
            "**Encadenamiento de propiedad:** si un procedimiento y las tablas que usa tienen el mismo dueño, basta con `EXECUTE` sobre el procedimiento.",
          ],
        },
        { type: "h2", text: "Row-Level Security" },
        {
          type: "p",
          text: "**RLS** filtra filas automáticamente según quién consulta, sin cambiar las consultas de la aplicación. Se define con una función inline que devuelve una fila cuando el acceso está permitido y una **política de seguridad** que la aplica como predicado de filtro (oculta filas en lecturas) o de bloqueo (impide escribir filas que no te pertenecen). En aplicaciones multiinquilino que usan un solo login, el inquilino se comunica con `SESSION_CONTEXT`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE SCHEMA seguridad;
GO
CREATE FUNCTION seguridad.fn_PorInquilino (@InquilinoId int)
RETURNS TABLE
WITH SCHEMABINDING
AS
RETURN SELECT 1 AS permitido
       WHERE @InquilinoId = CAST(SESSION_CONTEXT(N'InquilinoId') AS int);
GO
CREATE SECURITY POLICY seguridad.PoliticaInquilinos
    ADD FILTER PREDICATE seguridad.fn_PorInquilino(InquilinoId) ON ventas.Pedidos,
    ADD BLOCK  PREDICATE seguridad.fn_PorInquilino(InquilinoId) ON ventas.Pedidos AFTER INSERT
WITH (STATE = ON);
GO
-- La aplicación lo fija al abrir la conexión, como solo lectura
EXEC sys.sp_set_session_context @key = N'InquilinoId', @value = 42, @read_only = 1;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "RLS es tan seguro como el lugar donde fijas el contexto. Si el usuario puede ejecutar SQL arbitrario y cambiar `SESSION_CONTEXT`, puede saltársela; por eso se fija con `@read_only = 1` desde el código de la aplicación, nunca desde datos del usuario.",
        },
        { type: "h2", text: "Cifrado: TDE, TLS y Always Encrypted" },
        {
          type: "list",
          items: [
            "**TLS:** cifra la conexión. Los drivers modernos (`Microsoft.Data.SqlClient` 4+) usan `Encrypt=True` por defecto y validan el certificado; no lo desactives con `TrustServerCertificate=True` en producción.",
            "**TDE (Transparent Data Encryption):** cifra archivos de datos, log y respaldos en reposo. Protege ante el robo de discos o respaldos, pero cualquiera con permisos de consulta ve los datos en claro.",
            "**Dynamic Data Masking:** oculta parcialmente valores en los resultados (`xxxx@ejemplo.com`). Es una comodidad de presentación, no un control de seguridad fuerte.",
            "**Always Encrypted:** el cifrado y descifrado ocurre en el **driver del cliente**. El servidor solo ve texto cifrado, ni siquiera un `sysadmin` puede leerlo.",
          ],
        },
        {
          type: "p",
          text: "Always Encrypted usa dos claves: la **Column Master Key** (CMK), guardada fuera de SQL Server en Azure Key Vault, un HSM o el almacén de certificados; y la **Column Encryption Key** (CEK), guardada cifrada en la base. El cifrado **determinista** produce siempre el mismo valor cifrado para el mismo texto, lo que permite búsquedas por igualdad y joins pero revela patrones; el **aleatorio** es más seguro pero no admite búsquedas. Con **enclaves seguros** (VBS en SQL Server 2022) el servidor puede evaluar comparaciones de rango y `LIKE` dentro de una región de memoria protegida.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE ventas.Clientes (
    ClienteId int IDENTITY PRIMARY KEY,
    Nombre    nvarchar(100) NOT NULL,
    Documento char(11) COLLATE Latin1_General_BIN2
        ENCRYPTED WITH (COLUMN_ENCRYPTION_KEY = CEK_Clientes,
                        ENCRYPTION_TYPE = DETERMINISTIC,
                        ALGORITHM = 'AEAD_AES_256_CBC_HMAC_SHA_256') NOT NULL
);
-- La cadena de conexión del cliente necesita: Column Encryption Setting=Enabled`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Activa SQL Server Audit para registrar inicios de sesión fallidos, cambios de permisos y accesos a tablas sensibles, y envía esos registros fuera del servidor. SQL Server 2022 también ofrece Ledger para demostrar que nadie alteró datos históricos.",
        },
      ],
      keyTakeaways: [
        "Login es identidad de instancia; usuario es identidad de base. Usa roles propios y permisos por esquema.",
        "Aplica mínimo privilegio: la aplicación nunca debe ser sysadmin ni db_owner.",
        "RLS filtra filas de forma transparente con funciones inline y SESSION_CONTEXT de solo lectura.",
        "TDE protege en reposo; Always Encrypted protege incluso de los administradores porque cifra en el cliente.",
      ],
    },
    {
      slug: "sqlserver-respaldos-alta-disponibilidad-y-rendimiento",
      title: "Respaldos, Always On y tuning en producción",
      summary:
        "Estrategia de respaldos con RPO y RTO, restauración a un punto en el tiempo, Always On Availability Groups y un método de tuning basado en esperas.",
      skillId: "sqlserver",
      level: "avanzado",
      minutes: 24,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un respaldo que nunca restauraste es una suposición, no un respaldo. En producción tu trabajo es poder responder dos preguntas con números: cuántos datos puedes perder (**RPO**, Recovery Point Objective) y cuánto tiempo puedes estar caído (**RTO**, Recovery Time Objective). Todo lo demás, desde el tipo de respaldo hasta la topología de alta disponibilidad, se deriva de ahí.",
        },
        { type: "h2", text: "Modelos de recuperación y tipos de respaldo" },
        {
          type: "list",
          items: [
            "**SIMPLE:** el log se trunca automáticamente en cada checkpoint. No hay respaldos de log ni restauración a un punto en el tiempo.",
            "**FULL:** el log conserva todo hasta que lo respaldas. Permite restaurar a cualquier segundo. Es el modelo de producción.",
            "**BULK_LOGGED:** como FULL pero registra mínimamente las cargas masivas; se usa temporalmente durante grandes importaciones.",
            "**Completo:** copia toda la base. **Diferencial:** lo que cambió desde el último completo. **Log:** las transacciones desde el último respaldo de log.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Domingo: completo; diario: diferencial; cada 15 minutos: log  →  RPO de 15 minutos
BACKUP DATABASE Tienda TO DISK = N'R:\\respaldos\\Tienda_full.bak'
    WITH COMPRESSION, CHECKSUM, STATS = 10;

BACKUP DATABASE Tienda TO DISK = N'R:\\respaldos\\Tienda_diff.bak'
    WITH DIFFERENTIAL, COMPRESSION, CHECKSUM;

BACKUP LOG Tienda TO DISK = N'R:\\respaldos\\Tienda_log_1415.trn'
    WITH COMPRESSION, CHECKSUM;

-- SQL Server 2022 puede respaldar directamente a almacenamiento compatible con S3
-- BACKUP DATABASE Tienda TO URL = N's3://almacen.ejemplo.com/respaldos/Tienda.bak' WITH COMPRESSION;`,
        },
        { type: "h2", text: "Restaurar a un punto en el tiempo" },
        {
          type: "code",
          lang: "sql",
          code: `-- Alguien ejecutó un DELETE sin WHERE a las 14:37. Restaura a una copia hasta las 14:36.
RESTORE DATABASE Tienda_Recuperada FROM DISK = N'R:\\respaldos\\Tienda_full.bak'
    WITH MOVE N'Tienda' TO N'D:\\datos\\Tienda_Recuperada.mdf',
         MOVE N'Tienda_log' TO N'L:\\log\\Tienda_Recuperada.ldf',
         NORECOVERY;
RESTORE DATABASE Tienda_Recuperada FROM DISK = N'R:\\respaldos\\Tienda_diff.bak' WITH NORECOVERY;
RESTORE LOG Tienda_Recuperada FROM DISK = N'R:\\respaldos\\Tienda_log_1430.trn' WITH NORECOVERY;
RESTORE LOG Tienda_Recuperada FROM DISK = N'R:\\respaldos\\Tienda_log_1445.trn'
    WITH STOPAT = '2026-12-15T14:36:00', RECOVERY;`,
          caption: "NORECOVERY deja la base lista para aplicar más respaldos; RECOVERY la abre.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Automatiza restauraciones de prueba periódicas a otro servidor y ejecuta `DBCC CHECKDB` sobre la copia restaurada. Es la única forma de saber que tus respaldos sirven y de medir tu RTO real.",
        },
        { type: "h2", text: "Alta disponibilidad con Always On" },
        {
          type: "p",
          text: "Los **Availability Groups** (AG) replican una o varias bases desde una réplica primaria a hasta ocho secundarias enviando los registros del log. En modo **commit sincrónico** la primaria espera a que la secundaria endurezca el log antes de confirmar: cero pérdida de datos y failover automático, a cambio de latencia en cada transacción. En modo **asincrónico** la primaria no espera: ideal para un centro de datos remoto, con posible pérdida de datos en un failover forzado.",
        },
        {
          type: "list",
          items: [
            "**Listener:** nombre DNS virtual que siempre apunta a la primaria; usa `MultiSubnetFailover=True` en la cadena de conexión.",
            "**Secundarias legibles:** descargan reportes y respaldos con `ApplicationIntent=ReadOnly`.",
            "**Contained AG (nuevo en 2022):** replica también logins, jobs del Agent y otros objetos de `master` y `msdb`, el gran dolor histórico tras un failover.",
            "**Failover Cluster Instance (FCI):** protege la instancia completa con almacenamiento compartido; no protege ante fallos del almacenamiento.",
            "**Log shipping:** respaldos de log restaurados en otro servidor. Simple y barato para recuperación ante desastres.",
          ],
        },
        { type: "h2", text: "Tuning con método: empieza por las esperas" },
        {
          type: "p",
          text: "Cada vez que una tarea no puede avanzar, SQL Server registra por qué espera. Las estadísticas de espera te dicen dónde está el cuello de botella antes de tocar nada: `PAGEIOLATCH_*` indica lecturas de disco (falta memoria o índices), `LCK_M_*` bloqueos, `WRITELOG` latencia del log, `CXPACKET`/`CXCONSUMER` paralelismo y `SOS_SCHEDULER_YIELD` presión de CPU.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT TOP (10) wait_type,
       wait_time_ms / 1000 AS espera_seg,
       CAST(100.0 * wait_time_ms / SUM(wait_time_ms) OVER () AS decimal(5, 2)) AS pct
FROM sys.dm_os_wait_stats
WHERE wait_type NOT IN (N'SLEEP_TASK', N'LAZYWRITER_SLEEP', N'BROKER_TASK_STOP',
                        N'XE_TIMER_EVENT', N'REQUEST_FOR_DEADLOCK_SEARCH', N'CHECKPOINT_QUEUE',
                        N'SQLTRACE_INCREMENTAL_FLUSH_SLEEP', N'HADR_FILESTREAM_IOMGR_IOCOMPLETION')
ORDER BY wait_time_ms DESC;`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Configura lo básico: `max server memory` dejando memoria al sistema operativo, `MAXDOP` según núcleos por nodo NUMA, `cost threshold for parallelism` por encima de 5 (50 es un punto de partida común) y varios archivos de datos de igual tamaño en tempdb.",
            "Mira las esperas dominantes para saber qué recurso falta.",
            "Usa Query Store para encontrar las consultas que más consumen ese recurso.",
            "Corrige la consulta o el índice, mide con lecturas lógicas y compara en Query Store.",
            "Monitorea de forma continua y alerta sobre bloqueos largos, crecimiento del log y respaldos fallidos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mide antes y después de cada cambio, y cambia una cosa a la vez. El tuning sin línea base es superstición.",
        },
      ],
      keyTakeaways: [
        "Define RPO y RTO primero; la estrategia de respaldos y alta disponibilidad se deriva de ellos.",
        "El modelo FULL con respaldos de log permite restaurar a un punto en el tiempo con STOPAT.",
        "Prueba tus restauraciones y ejecuta DBCC CHECKDB de forma automatizada.",
        "Always On AG ofrece commit sincrónico sin pérdida o asincrónico para sitios remotos; 2022 agrega Contained AG.",
        "El tuning empieza por las estadísticas de espera y se valida con Query Store.",
      ],
    },
  ],
};

export default track;
