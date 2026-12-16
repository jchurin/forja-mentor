import type { Track } from "../types";

const track: Track = {
  slug: "sqlite",
  title: "SQLite a fondo: la base de datos embebida en producción",
  description:
    "Domina la base de datos más desplegada del mundo: tipos dinámicos y tablas STRICT, índices, WAL, pragmas, JSON, búsqueda de texto completo y cómo usarla con seguridad en apps móviles, edge y servidores.",
  kind: "tecnologia",
  icon: "🪶",
  skillIds: ["sqlite"],
  lessons: [
    // ───────────────────────────── FUNDAMENTOS ─────────────────────────────
    {
      slug: "sqlite-arquitectura-embebida",
      title: "Qué es SQLite y cómo funciona una base de datos embebida",
      summary:
        "SQLite no es un servidor: es una biblioteca que lee y escribe un archivo. Entiende su arquitectura, cuándo usarla y cuándo no.",
      skillId: "sqlite",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "SQLite está en tu teléfono, en tu navegador, en tu coche, en tu televisor y probablemente en una docena de aplicaciones de escritorio que usas cada día. Es, con diferencia, el motor de base de datos más desplegado del mundo. Y sin embargo funciona de una forma muy distinta a PostgreSQL o MySQL: no hay servidor, no hay usuarios, no hay puerto. Entender esa diferencia es la clave para usarla bien.",
        },
        { type: "h2", text: "Una biblioteca, no un servidor" },
        {
          type: "p",
          text: "En una base cliente-servidor tu aplicación envía SQL por la red a un proceso aparte que gestiona los datos. SQLite, en cambio, es una **biblioteca en C** que se enlaza dentro de tu proceso. Cuando ejecutas una consulta, es tu propio proceso el que analiza el SQL, planifica, lee las páginas del archivo y devuelve filas. No hay viaje de red: una consulta simple tarda microsegundos.",
        },
        {
          type: "list",
          items: [
            "**Un archivo, toda la base:** tablas, índices, vistas y triggers viven en un único archivo multiplataforma. Copiarlo (con cuidado, como veremos) es copiar la base entera.",
            "**Sin configuración:** no hay que instalar ni arrancar nada; abrir una conexión es abrir el archivo.",
            "**Transaccional:** cumple ACID incluso ante cortes de luz, gracias a su journal o a su registro WAL.",
            "**Estable:** el formato de archivo es compatible hacia atrás desde 2004 y el proyecto se compromete a soportarlo hasta 2050. Es uno de los formatos recomendados por la Biblioteca del Congreso de EE. UU. para preservación digital.",
            "**Dominio público:** sin licencia que gestionar.",
          ],
        },
        { type: "h2", text: "Las piezas internas" },
        {
          type: "p",
          text: "Por dentro, SQLite tiene un compilador que traduce cada sentencia SQL a un programa de **bytecode** que ejecuta una máquina virtual (VDBE). Ese programa recorre **B-trees**: uno por tabla y uno por índice. Debajo, el **pager** lee y escribe páginas de tamaño fijo (4096 bytes por defecto), mantiene una caché y coordina los bloqueos y el journal para garantizar atomicidad. Finalmente, una capa de sistema operativo (VFS) abstrae el acceso a archivos, lo que permite ejecutar SQLite incluso en el navegador sobre almacenamiento web.",
        },
        { type: "h2", text: "Tus primeros pasos con la CLI" },
        {
          type: "code",
          lang: "bash",
          code: `$ sqlite3 tienda.db
SQLite version 3.5x.x
sqlite> CREATE TABLE productos (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, precio REAL);
sqlite> INSERT INTO productos (nombre, precio) VALUES ('Taza', 7.5), ('Libreta', 3.2);
sqlite> .mode table
sqlite> SELECT * FROM productos;
+----+---------+--------+
| id | nombre  | precio |
+----+---------+--------+
| 1  | Taza    | 7.5    |
| 2  | Libreta | 3.2    |
+----+---------+--------+
sqlite> .schema productos
sqlite> .tables
sqlite> .quit`,
          caption: "La CLI oficial: los comandos que empiezan con punto son de la herramienta, no SQL.",
        },
        {
          type: "p",
          text: "Si abres `sqlite3` sin argumentos trabajas sobre una base **en memoria** que desaparece al salir; útil para experimentar. Comandos como `.import` para cargar CSV, `.dump` para exportar todo como SQL y `.backup` para copias seguras te acompañarán siempre.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Herramientas gráficas como DB Browser for SQLite o las extensiones de tu editor son cómodas para explorar, pero aprende la CLI: es la que tendrás en un servidor por SSH o en un contenedor mínimo.",
        },
        { type: "h2", text: "Cuándo usar SQLite y cuándo no" },
        {
          type: "p",
          text: "La documentación oficial lo resume así: SQLite no compite con PostgreSQL, compite con `fopen()`. Es ideal como formato de archivo de aplicaciones, como base local en móviles y escritorio, para caché, para análisis de datos, en dispositivos embebidos, en tests y, cada vez más, como base principal de aplicaciones web de tamaño pequeño y mediano que corren en un solo servidor.",
        },
        {
          type: "list",
          items: [
            "**Encaja bien:** un solo servidor o dispositivo, lecturas abundantes, escrituras moderadas (miles por segundo son posibles con transacciones bien agrupadas), datos hasta cientos de gigabytes.",
            "**Encaja mal:** muchos servidores escribiendo en la misma base a la vez, acceso a través de un sistema de archivos de red (NFS, SMB), necesidad de usuarios y permisos dentro de la base, o volúmenes de escritura concurrentes muy altos.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca pongas un archivo SQLite activo en una carpeta de red compartida ni en una carpeta sincronizada (Dropbox, iCloud) mientras se usa. Los bloqueos de archivos en esos sistemas no son fiables y la base se puede corromper.",
        },
      ],
      keyTakeaways: [
        "SQLite es una biblioteca embebida en tu proceso que lee y escribe un único archivo; no hay servidor.",
        "Internamente compila SQL a bytecode que recorre B-trees de páginas gestionadas por el pager.",
        "La CLI sqlite3 y sus comandos con punto (.schema, .dump, .backup) son herramientas esenciales.",
        "Es ideal para un solo nodo con escrituras moderadas; evita sistemas de archivos de red y muchos escritores distribuidos.",
      ],
    },
    {
      slug: "sqlite-tipos-afinidad-y-tablas-strict",
      title: "Tipos dinámicos, afinidad de tipos y tablas STRICT",
      summary:
        "Cómo guarda SQLite los valores: clases de almacenamiento, afinidad por columna, sus trampas y cómo las tablas STRICT las evitan.",
      skillId: "sqlite",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Si vienes de PostgreSQL, el sistema de tipos de SQLite te va a sorprender. En la mayoría de los motores el tipo pertenece a la **columna**; en SQLite pertenece al **valor**. Una columna declarada `INTEGER` puede, salvo que lo impidas, guardar el texto `'hola'`. Esta flexibilidad tiene ventajas, pero también genera bugs sutiles. En esta lección aprenderás las reglas exactas y cómo activar el tipado estricto.",
        },
        { type: "h2", text: "Clases de almacenamiento" },
        {
          type: "p",
          text: "Cada valor en SQLite tiene una de cinco **clases de almacenamiento**: `NULL`, `INTEGER` (entero con signo de hasta 8 bytes), `REAL` (coma flotante de 8 bytes), `TEXT` (cadena UTF-8 o UTF-16) y `BLOB` (bytes tal cual). La función `typeof()` te dice cuál tiene cada valor. No hay tipos nativos para booleanos ni fechas: los booleanos son enteros 0 y 1, y las fechas se guardan como texto ISO-8601, como número Unix o como día juliano, y se manipulan con `date()`, `datetime()`, `strftime()` y `unixepoch()`.",
        },
        { type: "h2", text: "Afinidad de tipos" },
        {
          type: "p",
          text: "El tipo que declaras en la columna no es una restricción, sino una **afinidad**: una preferencia que SQLite aplica intentando convertir el valor al insertarlo. La afinidad se deduce del nombre del tipo con estas reglas, en orden:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Si el nombre contiene `INT` → afinidad **INTEGER** (`INT`, `BIGINT`, `TINYINT`...).",
            "Si contiene `CHAR`, `CLOB` o `TEXT` → **TEXT** (`VARCHAR(20)` es TEXT y la longitud se ignora).",
            "Si contiene `BLOB` o no hay tipo → **BLOB** (no se convierte nada).",
            "Si contiene `REAL`, `FLOA` o `DOUB` → **REAL**.",
            "En cualquier otro caso → **NUMERIC** (`DECIMAL`, `BOOLEAN`, `DATE`... y también `STRING`).",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE prueba (a INTEGER, b TEXT, c STRING, d);
INSERT INTO prueba VALUES ('42', 42, '007', '42');
INSERT INTO prueba VALUES ('hola', 3.5, 'x', 1);

SELECT typeof(a), typeof(b), typeof(c), c, typeof(d) FROM prueba;
-- integer | text | integer | 7   | text
-- text    | text | text    | x   | integer`,
          caption: "La conversión ocurre solo si no pierde información; si no, el valor se guarda tal cual.",
        },
        {
          type: "p",
          text: "Observa la trampa de `STRING`: tiene afinidad NUMERIC, así que el código postal `'007'` se convirtió en el entero 7 y perdió los ceros. También ves que `'hola'` entró sin queja en una columna INTEGER. Las comparaciones siguen reglas parecidas: comparar una columna con afinidad numérica con un texto puede convertir el texto antes de comparar, pero dos valores de clases distintas sin afinidad se comparan por clase (todo INTEGER y REAL es menor que cualquier TEXT).",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca declares columnas como `STRING`: usa `TEXT`. Y recuerda que `VARCHAR(10)` no limita nada; si necesitas un máximo, añade `CHECK (length(col) <= 10)`.",
        },
        { type: "h2", text: "Tablas STRICT" },
        {
          type: "p",
          text: "Desde SQLite 3.37 (2021) puedes añadir la palabra `STRICT` al final del `CREATE TABLE`. En una tabla estricta cada columna debe declarar uno de estos tipos: `INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB` o `ANY`. SQLite sigue intentando la conversión sin pérdida (el texto `'42'` en una columna INTEGER se guarda como 42), pero si no es posible lanza un error en lugar de guardar el valor equivocado.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE pagos (
  id         INTEGER PRIMARY KEY,
  importe_cts INTEGER NOT NULL CHECK (importe_cts > 0),
  moneda     TEXT NOT NULL CHECK (length(moneda) = 3),
  pagado     INTEGER NOT NULL DEFAULT 0 CHECK (pagado IN (0, 1)),
  creado_en  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  metadatos  ANY
) STRICT;

INSERT INTO pagos (importe_cts, moneda) VALUES ('1500', 'EUR');  -- ok: se guarda 1500
INSERT INTO pagos (importe_cts, moneda) VALUES ('mil', 'EUR');
-- Error: cannot store TEXT value in INTEGER column pagos.importe_cts`,
        },
        {
          type: "p",
          text: "La columna `ANY` acepta cualquier valor sin convertirlo, útil para metadatos heterogéneos. Para comprobar si una tabla es estricta, consulta `SELECT name, strict FROM pragma_table_list`. Las tablas STRICT solo se pueden abrir con SQLite 3.37 o superior, algo a tener en cuenta si distribuyes el archivo a sistemas antiguos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "En proyectos nuevos usa `STRICT` por defecto y añade `CHECK` para booleanos, enumeraciones y formatos. Guarda el dinero como entero en céntimos: `REAL` es coma flotante y acumula errores de redondeo.",
        },
      ],
      keyTakeaways: [
        "En SQLite el tipo pertenece al valor: NULL, INTEGER, REAL, TEXT o BLOB.",
        "El tipo declarado es una afinidad que se deduce del nombre; STRING tiene afinidad NUMERIC y VARCHAR(n) no limita.",
        "No hay tipos nativos de fecha ni booleano: usa texto ISO-8601 o enteros, con CHECK.",
        "Las tablas STRICT rechazan valores que no encajan y son la opción recomendada en proyectos nuevos.",
      ],
    },
    {
      slug: "sqlite-rowid-claves-y-without-rowid",
      title: "rowid, INTEGER PRIMARY KEY, AUTOINCREMENT y WITHOUT ROWID",
      summary:
        "Cómo identifica SQLite cada fila, por qué INTEGER PRIMARY KEY es especial, cuándo usar AUTOINCREMENT y las tablas WITHOUT ROWID.",
      skillId: "sqlite",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Toda tabla normal de SQLite tiene una columna oculta llamada **rowid**: un entero de 64 bits con signo que identifica la fila de forma única. La tabla se almacena físicamente como un B-tree ordenado por ese rowid. Entender esto explica por qué ciertas claves primarias son mucho más rápidas que otras y evita sorpresas con identificadores reutilizados.",
        },
        { type: "h2", text: "La columna oculta rowid" },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE notas (texto TEXT NOT NULL);
INSERT INTO notas VALUES ('hola'), ('adiós');

SELECT rowid, texto FROM notas;
-- 1 | hola
-- 2 | adiós
-- También se puede llamar _rowid_ u oid.`,
        },
        {
          type: "p",
          text: "Buscar por rowid es la operación más rápida que existe en SQLite: una sola búsqueda en el B-tree de la tabla. Buscar por cualquier otra columna indexada requiere dos: primero en el índice para obtener el rowid y luego en la tabla.",
        },
        { type: "h2", text: "INTEGER PRIMARY KEY: un alias del rowid" },
        {
          type: "p",
          text: "Si declaras una columna exactamente como `INTEGER PRIMARY KEY`, esa columna **se convierte en el rowid**: no ocupa espacio extra ni necesita un índice aparte. Si insertas sin darle valor (o con `NULL`), SQLite asigna uno automáticamente, normalmente el mayor rowid existente más uno. Puedes obtener el último asignado con `last_insert_rowid()` o, mejor, con `RETURNING id`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE usuarios (
  id     INTEGER PRIMARY KEY,   -- alias del rowid
  email  TEXT NOT NULL UNIQUE
) STRICT;

INSERT INTO usuarios (email) VALUES ('ana@ejemplo.com') RETURNING id;

-- Cuidado: estas NO son alias del rowid
CREATE TABLE t1 (id INT PRIMARY KEY);          -- INT, no INTEGER
CREATE TABLE t2 (id INTEGER, PRIMARY KEY (id DESC));`,
          caption: "Solo la forma exacta INTEGER PRIMARY KEY crea el alias; INT PRIMARY KEY crea un índice aparte.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Por compatibilidad histórica, en tablas normales una `PRIMARY KEY` que no es `INTEGER PRIMARY KEY` admite `NULL` si no añades `NOT NULL` explícitamente. Escribe `TEXT PRIMARY KEY NOT NULL` o usa tablas `STRICT`, que lo exigen.",
        },
        { type: "h2", text: "AUTOINCREMENT: casi nunca lo necesitas" },
        {
          type: "p",
          text: "Sin `AUTOINCREMENT`, si borras la fila con el rowid más alto, el siguiente `INSERT` puede reutilizar ese número. Con `INTEGER PRIMARY KEY AUTOINCREMENT`, SQLite garantiza que nunca se reutiliza un id, guardando el máximo histórico en la tabla interna `sqlite_sequence`. El coste es una escritura extra en cada inserción. La propia documentación recomienda evitarlo salvo que la no reutilización sea un requisito real, por ejemplo si los ids aparecen en URLs o se referencian desde sistemas externos que podrían confundir una fila nueva con una borrada.",
        },
        { type: "h2", text: "Tablas WITHOUT ROWID" },
        {
          type: "p",
          text: "Cuando la clave natural no es un entero (un código, un UUID, una clave compuesta), una tabla normal guarda los datos ordenados por rowid y además necesita un índice para la clave primaria: dos B-trees. Una tabla `WITHOUT ROWID` se almacena directamente ordenada por su clave primaria, como un índice agrupado (clustered) de otros motores. Ahorra espacio y una búsqueda.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Tabla de unión muchos a muchos: clave compuesta, filas pequeñas
CREATE TABLE etiquetas_articulo (
  articulo_id INTEGER NOT NULL,
  etiqueta    TEXT    NOT NULL,
  PRIMARY KEY (articulo_id, etiqueta)
) STRICT, WITHOUT ROWID;

-- Diccionario clave-valor
CREATE TABLE ajustes (
  clave TEXT PRIMARY KEY,
  valor ANY
) STRICT, WITHOUT ROWID;`,
        },
        {
          type: "list",
          items: [
            "**Úsalas cuando:** la clave primaria no es un entero simple y las filas son pequeñas (la guía oficial sugiere menos de una veinteava parte del tamaño de página).",
            "**Evítalas cuando:** las filas son grandes (blobs, textos largos) o necesitas `last_insert_rowid()`, la API de blobs incrementales o `AUTOINCREMENT`, que no están disponibles.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para identificadores públicos, una opción habitual es combinar un `INTEGER PRIMARY KEY` interno (rápido para joins) con una columna `UNIQUE` de texto con un UUIDv7 o un id aleatorio para exponer en URLs y APIs.",
        },
        {
          type: "p",
          text: "Un detalle final: `VACUUM` puede renumerar los rowid de tablas que **no** tienen un `INTEGER PRIMARY KEY` declarado. Si guardas referencias a rowids, decláralos siempre como columna explícita.",
        },
      ],
      keyTakeaways: [
        "Cada tabla normal es un B-tree ordenado por un rowid entero de 64 bits.",
        "Solo INTEGER PRIMARY KEY (exacto) es alias del rowid; INT PRIMARY KEY crea un índice aparte.",
        "AUTOINCREMENT evita reutilizar ids a costa de escrituras extra; rara vez es necesario.",
        "WITHOUT ROWID agrupa la tabla por su clave primaria: ideal para claves no enteras y filas pequeñas.",
      ],
    },
    {
      slug: "sqlite-en-aplicaciones-movil-edge-y-tests",
      title: "SQLite en tus aplicaciones: servidor, móvil, navegador, edge y tests",
      summary:
        "Cómo usar SQLite desde Python, Node.js, Android, iOS, el navegador y plataformas edge, y cómo aprovecharla para tests rápidos.",
      skillId: "sqlite",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Como SQLite es una biblioteca, la forma de usarla depende de tu lenguaje y plataforma. La buena noticia es que casi todos los entornos la traen incluida o tienen un driver maduro. En esta lección recorres los escenarios más comunes en 2026 y los detalles que marcan la diferencia en cada uno.",
        },
        { type: "h2", text: "En el servidor: Python y Node.js" },
        {
          type: "p",
          text: "Python incluye el módulo `sqlite3` en su biblioteca estándar. Node.js trae el módulo integrado `node:sqlite` desde la versión 22.5, con una API síncrona; la alternativa veterana y muy rápida es `better-sqlite3`. Bun ofrece `bun:sqlite`. En todos los casos, el patrón es el mismo: abre una conexión, configura los pragmas y usa sentencias preparadas.",
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3

con = sqlite3.connect("app.db", timeout=5.0)  # timeout = espera ante bloqueos
con.execute("PRAGMA journal_mode = WAL")
con.execute("PRAGMA foreign_keys = ON")
con.row_factory = sqlite3.Row

with con:  # transacción: COMMIT al salir, ROLLBACK si hay excepción
    con.execute(
        "INSERT INTO tareas (titulo, prioridad) VALUES (?, ?)",
        ("Revisar PR", 2),
    )

for fila in con.execute("SELECT id, titulo FROM tareas WHERE prioridad <= ?", (2,)):
    print(fila["id"], fila["titulo"])`,
        },
        {
          type: "code",
          lang: "typescript",
          code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("app.db");
db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");

const insertar = db.prepare("INSERT INTO tareas (titulo, prioridad) VALUES (?, ?)");
const buscar = db.prepare("SELECT id, titulo FROM tareas WHERE prioridad <= ?");

insertar.run("Revisar PR", 2);
console.log(buscar.all(2));`,
          caption: "Node.js con el módulo integrado; prepara las sentencias una vez y reutilízalas.",
        },
        {
          type: "callout",
          tone: "info",
          text: "Las APIs síncronas de SQLite en Node no son un error de diseño: las consultas tardan microsegundos y evitar el salto al pool de hilos suele ser más rápido. Solo bloquearás el event loop si lanzas consultas lentas, así que mídelas.",
        },
        { type: "h2", text: "En el móvil y el escritorio" },
        {
          type: "list",
          items: [
            "**Android:** el sistema incluye SQLite y la biblioteca recomendada es **Room** (Jetpack), que verifica tus consultas en tiempo de compilación y gestiona migraciones.",
            "**iOS y macOS:** SQLite viene en el sistema; Core Data y SwiftData la usan por debajo, y bibliotecas como GRDB ofrecen acceso directo con Swift.",
            "**Multiplataforma:** Flutter (`sqflite`, `drift`), React Native (`expo-sqlite`), Kotlin Multiplatform (SQLDelight).",
            "**Escritorio:** Electron, Tauri y aplicaciones nativas usan SQLite como formato de documento o almacén local.",
          ],
        },
        {
          type: "p",
          text: "En móvil el patrón **local-first** es cada vez más común: la app lee y escribe en SQLite al instante, funciona sin conexión y sincroniza con el servidor en segundo plano. Las migraciones del esquema son críticas porque se ejecutan en millones de dispositivos que no controlas; usa `PRAGMA user_version` o el sistema de migraciones de tu biblioteca y pruébalas desde cada versión publicada.",
        },
        { type: "h2", text: "En el navegador y el edge" },
        {
          type: "p",
          text: "SQLite compila a **WebAssembly**. La compilación oficial puede persistir datos en el navegador mediante el Origin Private File System (OPFS) desde un Web Worker. En el edge, varios servicios ofrecen SQLite gestionado: Cloudflare D1 y los Durable Objects con almacenamiento SQLite, o Turso, basado en libSQL, un fork compatible que añade réplicas y acceso remoto. Estos servicios replican el archivo y te dan lecturas cercanas al usuario, pero las escrituras siguen yendo a un único primario.",
        },
        { type: "h2", text: "En los tests" },
        {
          type: "p",
          text: "Una base en memoria (`:memory:`) se crea en milisegundos y desaparece al cerrar la conexión, lo que la hace perfecta para tests unitarios aislados: cada test tiene su base limpia sin contenedores ni limpiezas.",
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3, pytest

@pytest.fixture
def db():
    con = sqlite3.connect(":memory:")
    con.execute("PRAGMA foreign_keys = ON")
    con.executescript(open("schema.sql").read())
    yield con
    con.close()

def test_no_permite_prioridad_invalida(db):
    with pytest.raises(sqlite3.IntegrityError):
        db.execute("INSERT INTO tareas (titulo, prioridad) VALUES ('x', 9)")`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si producción usa PostgreSQL, no sustituyas tus tests de integración por SQLite: los tipos, el aislamiento y funciones como `JSONB` o `ON CONFLICT` con varias columnas difieren. Usa SQLite en tests cuando producción también es SQLite, y PostgreSQL real (por ejemplo con Testcontainers) cuando no lo es.",
        },
      ],
      keyTakeaways: [
        "Python trae sqlite3 y Node.js node:sqlite; configura pragmas al abrir y usa sentencias preparadas.",
        "En Android usa Room y en iOS Core Data, SwiftData o GRDB; las migraciones deben probarse desde cada versión publicada.",
        "SQLite corre en el navegador con WebAssembly y OPFS, y en el edge con D1, Durable Objects o Turso.",
        "Las bases :memory: dan tests aislados y rápidos, pero no sustituyen probar contra el motor real de producción.",
      ],
    },
    // ───────────────────────────── INTERMEDIO ─────────────────────────────
    {
      slug: "sqlite-indices-y-explain-query-plan",
      title: "Índices y EXPLAIN QUERY PLAN en SQLite",
      summary:
        "Crea índices compuestos, parciales, de expresión y de cobertura en SQLite, y lee EXPLAIN QUERY PLAN para saber si se usan.",
      skillId: "sqlite",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "SQLite es rápida, pero no hace milagros: una consulta sobre una tabla de diez millones de filas sin el índice adecuado leerá diez millones de filas. La ventaja es que su planificador es relativamente simple y predecible, y `EXPLAIN QUERY PLAN` te dice exactamente qué va a hacer. En esta lección aprenderás a diseñar índices y a verificarlos.",
        },
        { type: "h2", text: "Cómo busca SQLite" },
        {
          type: "p",
          text: "Cada índice es un B-tree aparte que guarda las columnas indexadas ordenadas más el rowid de la fila. Una búsqueda por índice localiza las entradas que cumplen la condición y, por cada una, salta al B-tree de la tabla con el rowid para leer el resto de columnas. Si todas las columnas necesarias están en el índice, ese segundo salto se evita: es un **índice de cobertura**.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE pedidos (
  id         INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL,
  estado     TEXT NOT NULL,
  total_cts  INTEGER NOT NULL,
  creado_en  TEXT NOT NULL
) STRICT;

EXPLAIN QUERY PLAN
SELECT id, total_cts FROM pedidos WHERE cliente_id = 42 ORDER BY creado_en DESC;
-- QUERY PLAN
-- |--SCAN pedidos
-- \`--USE TEMP B-TREE FOR ORDER BY

CREATE INDEX idx_pedidos_cliente_fecha ON pedidos (cliente_id, creado_en);

EXPLAIN QUERY PLAN
SELECT id, total_cts FROM pedidos WHERE cliente_id = 42 ORDER BY creado_en DESC;
-- QUERY PLAN
-- \`--SEARCH pedidos USING INDEX idx_pedidos_cliente_fecha (cliente_id=?)`,
          caption: "Antes: recorrido completo y ordenamiento temporal. Después: búsqueda por índice sin ordenar.",
        },
        { type: "h2", text: "Leer EXPLAIN QUERY PLAN" },
        {
          type: "list",
          items: [
            "`SCAN tabla`: recorre la tabla entera. Aceptable en tablas pequeñas o si de verdad necesitas todas las filas.",
            "`SEARCH tabla USING INDEX idx (col=?)`: usa el índice; entre paréntesis ves qué columnas del índice aprovecha (`col=?` igualdad, `col>?` rango).",
            "`USING COVERING INDEX`: responde solo con el índice, sin tocar la tabla. Lo ideal para consultas muy frecuentes.",
            "`USING INTEGER PRIMARY KEY (rowid=?)`: búsqueda directa por rowid, la más rápida.",
            "`USE TEMP B-TREE FOR ORDER BY` o `GROUP BY`: tiene que ordenar en memoria o disco temporal; un índice con el orden adecuado lo evita.",
            "`AUTOMATIC COVERING INDEX`: SQLite crea un índice temporal solo para esta consulta. Es una pista clara de que te falta un índice permanente.",
          ],
        },
        { type: "h2", text: "Tipos de índice útiles" },
        {
          type: "code",
          lang: "sql",
          code: `-- Compuesto: igualdad primero, rango u orden después
CREATE INDEX idx_pedidos_estado_fecha ON pedidos (estado, creado_en);

-- Parcial: solo las filas que consultas a menudo
CREATE INDEX idx_pedidos_pendientes ON pedidos (creado_en)
  WHERE estado = 'pendiente';

-- De expresión: búsquedas sin distinguir mayúsculas
CREATE INDEX idx_clientes_email_lower ON clientes (lower(email));
SELECT id FROM clientes WHERE lower(email) = lower(?);

-- Único parcial: un solo carrito abierto por cliente
CREATE UNIQUE INDEX uq_carrito_abierto ON carritos (cliente_id)
  WHERE cerrado_en IS NULL;`,
        },
        {
          type: "p",
          text: "Para que SQLite use un índice parcial, el `WHERE` de la consulta debe implicar claramente la condición del índice; lo más seguro es repetirla literalmente. Para un índice de expresión, la consulta debe usar exactamente la misma expresión. Y la regla del prefijo aplica igual que en otros motores: un índice `(estado, creado_en)` no ayuda a filtrar solo por `creado_en`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Las comparaciones con `LIKE` solo usan índices en casos concretos (prefijo fijo y colación compatible; por defecto `LIKE` no distingue mayúsculas en ASCII, lo que choca con la colación `BINARY` del índice). Para búsquedas de texto reales usa FTS5.",
        },
        { type: "h2", text: "Estadísticas: ANALYZE y PRAGMA optimize" },
        {
          type: "p",
          text: "Cuando hay varios índices posibles, el planificador elige según estadísticas que `ANALYZE` guarda en la tabla `sqlite_stat1`. Sin estadísticas usa heurísticas que a veces eligen mal. La recomendación actual es ejecutar `PRAGMA optimize` periódicamente o al cerrar las conexiones de larga duración: solo analiza las tablas que lo necesitan y es barato.",
        },
        {
          type: "code",
          lang: "sql",
          code: `PRAGMA optimize;          -- al cerrar la conexión o cada pocas horas
ANALYZE;                  -- análisis completo, tras cargas masivas
SELECT * FROM sqlite_stat1 WHERE tbl = 'pedidos';`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "En la CLI, `.eqp on` muestra automáticamente el plan de cada consulta que ejecutas, y `.expert` sugiere índices para una consulta. Úsalos con una copia de la base de producción para que las estadísticas sean realistas.",
        },
        {
          type: "p",
          text: "Por último, recuerda que cada índice ralentiza las escrituras y ocupa espacio en el archivo. Revisa periódicamente qué índices usan tus consultas reales y elimina los que nadie usa, en especial los que duplican el prefijo de otro índice compuesto.",
        },
      ],
      keyTakeaways: [
        "Un índice es un B-tree con las columnas indexadas y el rowid; si cubre la consulta, no se visita la tabla.",
        "EXPLAIN QUERY PLAN distingue SCAN, SEARCH, COVERING INDEX y ordenamientos temporales.",
        "SQLite admite índices compuestos, parciales, de expresión y únicos parciales.",
        "PRAGMA optimize mantiene las estadísticas del planificador al día con poco coste.",
      ],
    },
    {
      slug: "sqlite-transacciones-y-modo-wal",
      title: "Transacciones, bloqueos y el modo WAL",
      summary:
        "Cómo garantiza SQLite atomicidad con rollback journal o WAL, los tipos de BEGIN, el error SQLITE_BUSY y por qué WAL mejora la concurrencia.",
      skillId: "sqlite",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "SQLite garantiza transacciones ACID sobre un archivo normal, incluso si se va la luz a mitad de una escritura. Cómo lo consigue determina su rendimiento y su concurrencia. Elegir bien el modo de journal y el tipo de transacción es probablemente la decisión de configuración más importante que tomarás con SQLite.",
        },
        { type: "h2", text: "Autocommit y transacciones explícitas" },
        {
          type: "p",
          text: "Por defecto cada sentencia es su propia transacción (**autocommit**). Eso implica que cada `INSERT` suelto espera a que los datos lleguen físicamente al disco con `fsync`, lo que limita a unas decenas o cientos de escrituras por segundo. Agrupar muchas escrituras en una sola transacción las hace cientos de veces más rápidas.",
        },
        {
          type: "code",
          lang: "sql",
          code: `BEGIN IMMEDIATE;
INSERT INTO eventos (tipo, datos) VALUES ('click', '{"x":1}');
INSERT INTO eventos (tipo, datos) VALUES ('click', '{"x":2}');
-- ... miles de filas
COMMIT;`,
          caption: "Una transacción, un solo fsync: la forma correcta de cargar datos.",
        },
        { type: "h2", text: "DEFERRED, IMMEDIATE y EXCLUSIVE" },
        {
          type: "list",
          items: [
            "`BEGIN` o `BEGIN DEFERRED` (por defecto): no toma ningún bloqueo hasta la primera lectura o escritura. Si empieza leyendo y luego intenta escribir, debe **subir** de bloqueo de lectura a escritura, y eso puede fallar con `SQLITE_BUSY` si otra conexión escribió entre medias.",
            "`BEGIN IMMEDIATE`: toma el bloqueo de escritura al empezar. Si otra conexión está escribiendo, espera (según el `busy_timeout`) o falla al principio, antes de hacer trabajo inútil.",
            "`BEGIN EXCLUSIVE`: en modo WAL equivale a IMMEDIATE; en modo rollback además impide nuevas lecturas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Usa `BEGIN IMMEDIATE` para toda transacción que vaya a escribir. Con `DEFERRED`, una transacción que lee y luego escribe puede recibir `SQLITE_BUSY` al instante, sin que el `busy_timeout` ayude, porque esperar no arreglaría que su instantánea de lectura quedó obsoleta.",
        },
        { type: "h2", text: "Rollback journal: el modo clásico" },
        {
          type: "p",
          text: "En el modo por defecto (`DELETE`), antes de modificar una página SQLite copia su contenido original a un archivo `-journal`. Si la transacción falla o hay un corte, al reabrir restaura esas páginas. El problema es la concurrencia: mientras alguien escribe el archivo principal, nadie puede leer, y mientras hay lectores, el escritor no puede confirmar.",
        },
        { type: "h2", text: "Write-Ahead Log (WAL)" },
        {
          type: "p",
          text: "En modo **WAL** las cosas se invierten: el archivo principal no se toca durante la transacción y los cambios se **añaden** al final de un archivo `-wal`. Los lectores leen el archivo principal más las partes del WAL confirmadas antes de que empezaran, así que obtienen una instantánea consistente sin bloquear a nadie. Periódicamente, un **checkpoint** copia las páginas del WAL al archivo principal (por defecto, cuando el WAL alcanza unas 1000 páginas).",
        },
        {
          type: "code",
          lang: "sql",
          code: `PRAGMA journal_mode = WAL;     -- persistente: queda guardado en el archivo
PRAGMA synchronous = NORMAL;   -- seguro en WAL; fsync solo en checkpoints
PRAGMA busy_timeout = 5000;    -- esperar hasta 5 s si hay otro escritor
PRAGMA wal_autocheckpoint = 1000;

-- Forzar un checkpoint y truncar el WAL (por ejemplo, antes de un backup)
PRAGMA wal_checkpoint(TRUNCATE);`,
        },
        {
          type: "list",
          items: [
            "**Lectores y escritor concurrentes:** los lectores no bloquean al escritor ni el escritor a los lectores.",
            "**Un solo escritor:** sigue habiendo como máximo una transacción de escritura a la vez.",
            "**Más rápido:** escribir secuencialmente al final del WAL suele ser mucho más rápido que el journal clásico.",
            "**Archivos extra:** aparecen `-wal` y `-shm` junto a la base; forman parte de ella mientras haya conexiones.",
            "**Limitaciones:** requiere memoria compartida entre procesos, así que no funciona en sistemas de archivos de red.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Con `synchronous = NORMAL` en WAL la base nunca se corrompe, pero ante un corte de energía puedes perder las últimas transacciones confirmadas que aún no llegaron a un checkpoint. Si cada transacción confirmada debe sobrevivir a un apagón, usa `synchronous = FULL`.",
        },
        { type: "h2", text: "El checkpoint que nunca termina" },
        {
          type: "p",
          text: "Un checkpoint solo puede copiar las páginas que ningún lector activo sigue necesitando. Si siempre hay una transacción de lectura abierta (por ejemplo, un cursor que nunca se cierra o lectores que se solapan sin pausa), el WAL crece sin límite y las lecturas se vuelven más lentas. Cierra tus transacciones de lectura, no dejes cursores a medias y vigila el tamaño del archivo `-wal` en producción.",
        },
        {
          type: "p",
          text: "Los `SAVEPOINT` funcionan como en otros motores y permiten transacciones anidadas: `SAVEPOINT paso1;` ... `ROLLBACK TO paso1;` deshace solo esa parte. Muchos ORM los usan para implementar transacciones anidadas.",
        },
      ],
      keyTakeaways: [
        "Agrupa escrituras en transacciones: cada autocommit implica un fsync costoso.",
        "Usa BEGIN IMMEDIATE para transacciones de escritura y evita SQLITE_BUSY al subir de bloqueo.",
        "WAL permite lectores concurrentes con un escritor y suele ser más rápido que el journal clásico.",
        "Vigila los checkpoints: lectores eternos impiden que el WAL se recicle.",
      ],
    },
    {
      slug: "sqlite-pragmas-esenciales",
      title: "Pragmas esenciales para configurar SQLite",
      summary:
        "Los PRAGMA que debes conocer: foreign_keys, journal_mode, synchronous, busy_timeout, cache_size, user_version e integrity_check.",
      skillId: "sqlite",
      level: "intermedio",
      minutes: 15,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los valores por defecto de SQLite priorizan la compatibilidad con aplicaciones de hace veinte años, no el rendimiento ni la seguridad de una aplicación moderna. Los **PRAGMA** son sentencias especiales que leen o cambian la configuración de la conexión o de la base. Saber cuáles tocar, y cuáles son persistentes, te ahorrará muchos incidentes.",
        },
        { type: "h2", text: "Persistentes frente a por conexión" },
        {
          type: "p",
          text: "Algunos pragmas se guardan en el archivo y valen para siempre, como `journal_mode = WAL`, `page_size`, `auto_vacuum` o `user_version`. La mayoría, en cambio, solo afectan a la **conexión actual** y hay que ejecutarlos cada vez que abres una: `foreign_keys`, `busy_timeout`, `synchronous`, `cache_size` o `temp_store`. Este es el error más común: configurar algo en la CLI y suponer que tu aplicación lo hereda.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Ejecutar al abrir CADA conexión de la aplicación
PRAGMA journal_mode = WAL;        -- persistente, pero es barato repetirlo
PRAGMA synchronous = NORMAL;      -- buen equilibrio en WAL
PRAGMA foreign_keys = ON;         -- ¡desactivadas por defecto!
PRAGMA busy_timeout = 5000;       -- ms a esperar si la base está ocupada
PRAGMA cache_size = -64000;       -- negativo = KiB: unos 64 MB de caché
PRAGMA temp_store = MEMORY;       -- tablas e índices temporales en RAM

-- Al cerrar conexiones de larga duración
PRAGMA optimize;`,
          caption: "Una configuración de partida razonable para una aplicación de servidor.",
        },
        { type: "h2", text: "Los más importantes, uno a uno" },
        {
          type: "list",
          items: [
            "`foreign_keys`: si no lo activas, las cláusulas `REFERENCES` y `ON DELETE CASCADE` se aceptan pero **no se aplican**. Debe ejecutarse fuera de una transacción. `PRAGMA foreign_key_check` lista las violaciones existentes.",
            "`busy_timeout`: sin él, si otra conexión tiene el bloqueo de escritura recibes `SQLITE_BUSY` inmediatamente. Con él, SQLite reintenta durante ese tiempo.",
            "`synchronous`: `FULL` hace fsync en cada commit; `NORMAL` en WAL solo en checkpoints; `OFF` deja la durabilidad al sistema operativo y solo es aceptable para datos desechables.",
            "`cache_size`: número de páginas (positivo) o KiB (negativo) de caché por conexión. El valor por defecto es unos 2 MB.",
            "`mmap_size`: permite leer el archivo mediante memoria mapeada, lo que puede acelerar lecturas en bases grandes.",
            "`journal_size_limit`: limita el tamaño al que se trunca el WAL tras un checkpoint.",
          ],
        },
        { type: "h2", text: "user_version para migraciones" },
        {
          type: "p",
          text: "`PRAGMA user_version` es un entero de 32 bits guardado en la cabecera del archivo que SQLite no usa para nada: es tuyo. Es la forma más simple de versionar el esquema, muy usada en apps móviles y herramientas CLI.",
        },
        {
          type: "code",
          lang: "python",
          code: `MIGRACIONES = [
    "CREATE TABLE tareas (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL) STRICT",
    "ALTER TABLE tareas ADD COLUMN hecha INTEGER NOT NULL DEFAULT 0",
    "CREATE INDEX idx_tareas_hecha ON tareas (hecha)",
]

def migrar(con):
    version = con.execute("PRAGMA user_version").fetchone()[0]
    for i, sql in enumerate(MIGRACIONES[version:], start=version + 1):
        with con:  # cada migración en su transacción
            con.execute(sql)
            con.execute(f"PRAGMA user_version = {i}")  # i es un entero nuestro`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Los pragmas no aceptan parámetros `?`, por eso el ejemplo interpola el número. Es seguro solo porque `i` es un entero generado por tu propio código; nunca interpoles datos externos en un pragma.",
        },
        { type: "h2", text: "Diagnóstico e introspección" },
        {
          type: "code",
          lang: "sql",
          code: `PRAGMA integrity_check;      -- verificación completa (lenta en bases grandes)
PRAGMA quick_check;          -- versión más rápida
PRAGMA table_info(pedidos);  -- columnas, tipos, NOT NULL, PK
PRAGMA index_list(pedidos);
PRAGMA compile_options;      -- cómo se compiló tu SQLite

-- Funciones de tabla: los pragmas en consultas normales
SELECT name, type FROM pragma_table_info('pedidos') WHERE "notnull" = 1;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un pragma con un nombre mal escrito no da error: SQLite ignora los pragmas desconocidos en silencio. Después de configurar, léelos (`PRAGMA foreign_keys;`) en un test de arranque para confirmar que tienen el valor esperado.",
        },
        {
          type: "p",
          text: "Hay pragmas peligrosos que conviene conocer para no usarlos a la ligera: `journal_mode = OFF` o `MEMORY` y `synchronous = OFF` pueden corromper la base ante un fallo, y `writable_schema` permite editar el esquema interno a mano. Están pensados para casos muy específicos, como cargas iniciales de datos que puedes regenerar.",
        },
      ],
      keyTakeaways: [
        "journal_mode y user_version persisten en el archivo; foreign_keys, busy_timeout y synchronous son por conexión.",
        "Activa foreign_keys en cada conexión: por defecto las claves foráneas no se aplican.",
        "user_version es una forma simple y fiable de versionar migraciones.",
        "Los pragmas desconocidos se ignoran en silencio: verifica la configuración al arrancar.",
      ],
    },
    {
      slug: "sqlite-funciones-json",
      title: "JSON en SQLite: extraer, consultar, indexar y construir",
      summary:
        "Usa json_extract, los operadores -> y ->>, json_each, json_group_array y JSONB en SQLite, e indexa campos JSON con columnas generadas.",
      skillId: "sqlite",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "SQLite incluye un completo conjunto de funciones JSON, activado por defecto desde la versión 3.38. Puedes guardar documentos JSON en columnas `TEXT`, extraer campos, expandir arrays como filas, construir respuestas JSON directamente en SQL e indexar campos internos. Es una herramienta potente para datos semiestructurados, siempre que no la uses para evitar diseñar el esquema.",
        },
        { type: "h2", text: "Extraer valores" },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE eventos (
  id    INTEGER PRIMARY KEY,
  datos TEXT NOT NULL CHECK (json_valid(datos))
) STRICT;

INSERT INTO eventos (datos) VALUES
  ('{"tipo":"compra","usuario":{"id":7,"pais":"MX"},"items":[{"sku":"A","cant":2}]}');

SELECT json_extract(datos, '$.tipo')         AS tipo,      -- 'compra'
       datos ->> '$.usuario.pais'            AS pais,      -- 'MX' (valor SQL)
       datos -> '$.usuario'                  AS usuario,   -- '{"id":7,"pais":"MX"}' (JSON)
       datos ->> '$.items[0].sku'            AS primer_sku -- 'A'
FROM eventos;`,
        },
        {
          type: "list",
          items: [
            "`json_extract(json, ruta)` devuelve un valor SQL (texto, número, NULL) para escalares y texto JSON para objetos y arrays.",
            "`->>` devuelve siempre un valor SQL, como en PostgreSQL. `->` devuelve siempre JSON (un texto entre comillas si es una cadena).",
            "Las rutas empiezan con `$`, usan `.campo` y `[índice]`; `[#-1]` es el último elemento. Con los operadores puedes abreviar: `datos ->> 'tipo'`.",
            "`json_valid()` en un `CHECK` impide guardar JSON mal formado.",
          ],
        },
        { type: "h2", text: "Expandir arrays con json_each" },
        {
          type: "p",
          text: "`json_each` es una **función de tabla**: convierte cada elemento de un array (o cada clave de un objeto) en una fila con columnas `key`, `value`, `type` y más. Combinada con un join lateral implícito, permite consultar contenido anidado como si fuera una tabla.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Unidades vendidas por SKU a partir de los arrays de items
SELECT item.value ->> 'sku'       AS sku,
       SUM(item.value ->> 'cant') AS unidades
FROM eventos e, json_each(e.datos, '$.items') AS item
WHERE e.datos ->> 'tipo' = 'compra'
GROUP BY sku
ORDER BY unidades DESC;

-- Artículos que tienen la etiqueta 'sqlite' en un array JSON
SELECT a.titulo
FROM articulos a
WHERE EXISTS (SELECT 1 FROM json_each(a.etiquetas) WHERE value = 'sqlite');`,
        },
        { type: "h2", text: "Construir JSON y modificarlo" },
        {
          type: "p",
          text: "`json_object`, `json_array`, `json_group_array` y `json_group_object` construyen JSON. Desde SQLite 3.44 los agregados admiten `ORDER BY` dentro de la llamada, así que puedes controlar el orden de los elementos. Para modificar documentos tienes `json_set` (crea o reemplaza), `json_insert` (solo crea), `json_replace` (solo reemplaza), `json_remove` y `json_patch` (fusiona según RFC 7396).",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Una fila por cliente con sus pedidos como array JSON ordenado
SELECT json_object(
         'cliente', c.nombre,
         'pedidos', json_group_array(json_object('id', p.id, 'total', p.total)
                                     ORDER BY p.id)
       ) AS documento
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id;

UPDATE eventos SET datos = json_set(datos, '$.procesado', json('true')) WHERE id = 1;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Al anidar, `json_object` reconoce el resultado de otra función JSON como JSON y no lo escapa como texto. Si el valor viene de una columna de texto, envuélvelo en `json(...)` para que se trate como JSON y no como cadena.",
        },
        { type: "h2", text: "Indexar campos JSON" },
        {
          type: "p",
          text: "Filtrar por `datos ->> 'tipo'` en millones de filas obliga a analizar cada documento. Tienes dos opciones: un índice de expresión con exactamente la misma expresión que usas en las consultas, o una **columna generada** virtual que expone el campo con nombre propio y luego se indexa. La segunda es más legible y evita discrepancias de expresión.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE eventos
  ADD COLUMN tipo TEXT GENERATED ALWAYS AS (datos ->> '$.tipo') VIRTUAL;

CREATE INDEX idx_eventos_tipo ON eventos (tipo);

SELECT COUNT(*) FROM eventos WHERE tipo = 'compra';  -- usa el índice`,
        },
        {
          type: "p",
          text: "Desde la versión 3.45 existe **JSONB**, una representación binaria interna que se guarda en un `BLOB` y evita volver a analizar el texto en cada acceso. Las funciones `jsonb()`, `jsonb_set()` y compañía producen ese formato y todas las funciones `json_*` lo aceptan como entrada. Ojo: no es compatible con el JSONB de PostgreSQL, es un formato propio.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si un campo JSON participa en joins, necesita integridad referencial o se consulta en casi todas las consultas, probablemente merece ser una columna normal. Usa JSON para atributos realmente variables, no como atajo para no migrar el esquema.",
        },
      ],
      keyTakeaways: [
        "json_extract y ->> devuelven valores SQL; -> devuelve JSON.",
        "json_each convierte arrays en filas para filtrar, agregar o unir contenido anidado.",
        "json_group_array con ORDER BY (3.44+) construye documentos JSON ordenados en una consulta.",
        "Indexa campos JSON con columnas generadas o índices de expresión; JSONB evita reanalizar el texto.",
      ],
    },

    // ───────────────────────────── AVANZADO ─────────────────────────────
    {
      slug: "sqlite-busqueda-de-texto-completo-fts5",
      title: "Búsqueda de texto completo con FTS5",
      summary:
        "Crea índices de texto completo con FTS5: tokenizadores, consultas MATCH, ranking bm25, fragmentos resaltados y tablas de contenido externo.",
      skillId: "sqlite",
      level: "avanzado",
      minutes: 18,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Un buscador con `LIKE '%texto%'` recorre todas las filas, no entiende palabras, no ordena por relevancia y no ignora acentos. **FTS5** es la extensión de búsqueda de texto completo de SQLite, incluida en la mayoría de las distribuciones. Construye un **índice invertido** (de cada palabra a los documentos que la contienen) y te da en unas líneas de SQL un buscador sorprendentemente bueno para documentación, notas, catálogos o correos.",
        },
        { type: "h2", text: "Crear una tabla FTS5" },
        {
          type: "code",
          lang: "sql",
          code: `CREATE VIRTUAL TABLE docs USING fts5(
  titulo,
  cuerpo,
  tokenize = 'unicode61 remove_diacritics 2'
);

INSERT INTO docs (titulo, cuerpo) VALUES
  ('Índices en SQLite', 'Un índice B-tree acelera las búsquedas por columna.'),
  ('Modo WAL', 'El registro de escritura anticipada mejora la concurrencia.'),
  ('Búsqueda', 'FTS5 crea un índice invertido para buscar palabras.');

SELECT titulo FROM docs WHERE docs MATCH 'indice';
-- Índices en SQLite / Búsqueda   (sin acentos ni mayúsculas)`,
          caption: "remove_diacritics 2 hace que 'indice' encuentre 'índice'.",
        },
        {
          type: "p",
          text: "Una tabla FTS5 es una **tabla virtual**: se consulta como una tabla, pero por debajo mantiene varias tablas internas con el índice invertido. Las columnas no tienen tipos y todas se indexan. Cada fila tiene un `rowid` que puedes fijar para enlazarla con tu tabla principal.",
        },
        { type: "h2", text: "Tokenizadores" },
        {
          type: "list",
          items: [
            "`unicode61` (por defecto): separa por caracteres no alfanuméricos Unicode y pasa a minúsculas. Con `remove_diacritics 2` ignora tildes, imprescindible en español.",
            "`porter`: envoltorio que aplica stemming en **inglés** (`running` y `run` coinciden). No sirve para español.",
            "`trigram`: indexa secuencias de tres caracteres y permite búsquedas de subcadenas arbitrarias, incluso con `LIKE` y `GLOB`, a cambio de un índice mucho mayor.",
            "`ascii`: solo para texto ASCII, rara vez lo querrás.",
          ],
        },
        { type: "h2", text: "La sintaxis de MATCH" },
        {
          type: "code",
          lang: "sql",
          code: `SELECT rowid, titulo FROM docs WHERE docs MATCH 'indice busqueda';     -- ambas palabras (AND implícito)
SELECT rowid, titulo FROM docs WHERE docs MATCH 'wal OR fts5';
SELECT rowid, titulo FROM docs WHERE docs MATCH '"indice invertido"';  -- frase exacta
SELECT rowid, titulo FROM docs WHERE docs MATCH 'concurr*';            -- prefijo
SELECT rowid, titulo FROM docs WHERE docs MATCH 'titulo: wal';         -- solo en una columna
SELECT rowid, titulo FROM docs WHERE docs MATCH 'indice NOT wal';
SELECT rowid, titulo FROM docs WHERE docs MATCH 'NEAR(indice busquedas, 5)';`,
        },
        { type: "h2", text: "Relevancia, resaltado y fragmentos" },
        {
          type: "p",
          text: "FTS5 implementa **bm25**, el algoritmo de ranking clásico de los buscadores. La columna oculta `rank` devuelve ese valor (más negativo es más relevante), así que `ORDER BY rank` da los mejores primero. Puedes ponderar columnas pasando pesos a `bm25()`. Las funciones `highlight()` y `snippet()` devuelven el texto con las coincidencias marcadas, listo para mostrar en una interfaz.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT rowid,
       highlight(docs, 0, '[', ']')               AS titulo,
       snippet(docs, 1, '[', ']', '…', 8)         AS fragmento,
       bm25(docs, 10.0, 1.0)                      AS puntuacion  -- el título pesa 10 veces más
FROM docs
WHERE docs MATCH ?
ORDER BY puntuacion
LIMIT 20;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La cadena de `MATCH` tiene su propia sintaxis: una comilla doble suelta, un guion o una palabra como `NOT` escritos por el usuario pueden provocar un error de sintaxis FTS5. Pásala como parámetro y, para búsquedas simples, conviértela en frases entre comillas dobles (duplicando las comillas internas) antes de enviarla.",
        },
        { type: "h2", text: "Tablas de contenido externo" },
        {
          type: "p",
          text: "Por defecto FTS5 guarda una copia del texto. Si los datos ya viven en una tabla normal, una tabla de **contenido externo** (`content='articulos'`) indexa sin duplicar: lee el texto de tu tabla cuando lo necesita. A cambio, mantener el índice sincronizado es tu responsabilidad, normalmente con triggers.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE VIRTUAL TABLE articulos_fts USING fts5(
  titulo, cuerpo,
  content = 'articulos', content_rowid = 'id',
  tokenize = 'unicode61 remove_diacritics 2'
);

CREATE TRIGGER articulos_ai AFTER INSERT ON articulos BEGIN
  INSERT INTO articulos_fts (rowid, titulo, cuerpo) VALUES (new.id, new.titulo, new.cuerpo);
END;
CREATE TRIGGER articulos_ad AFTER DELETE ON articulos BEGIN
  INSERT INTO articulos_fts (articulos_fts, rowid, titulo, cuerpo)
  VALUES ('delete', old.id, old.titulo, old.cuerpo);
END;
CREATE TRIGGER articulos_au AFTER UPDATE ON articulos BEGIN
  INSERT INTO articulos_fts (articulos_fts, rowid, titulo, cuerpo)
  VALUES ('delete', old.id, old.titulo, old.cuerpo);
  INSERT INTO articulos_fts (rowid, titulo, cuerpo) VALUES (new.id, new.titulo, new.cuerpo);
END;

-- Reconstruir el índice completo si se desincroniza
INSERT INTO articulos_fts (articulos_fts) VALUES ('rebuild');`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Tras cargas masivas ejecuta `INSERT INTO docs(docs) VALUES ('optimize')` para fusionar los segmentos del índice y acelerar las búsquedas. Para necesidades de búsqueda más avanzadas (sinónimos, facetas, tolerancia a errores tipográficos en muchos idiomas) evalúa un motor dedicado.",
        },
      ],
      keyTakeaways: [
        "FTS5 crea un índice invertido como tabla virtual y se consulta con MATCH.",
        "Para español usa unicode61 con remove_diacritics 2; porter solo sirve para inglés y trigram para subcadenas.",
        "ORDER BY rank o bm25() ordena por relevancia; highlight y snippet preparan resultados para mostrar.",
        "Las tablas de contenido externo evitan duplicar texto pero requieren triggers para sincronizarse.",
      ],
    },
    {
      slug: "sqlite-concurrencia-y-limites",
      title: "Concurrencia, rendimiento y límites de SQLite",
      summary:
        "Un escritor a la vez: cómo diseñar aplicaciones concurrentes con SQLite, evitar SQLITE_BUSY, conocer sus límites y cambiar el esquema.",
      skillId: "sqlite",
      level: "avanzado",
      minutes: 17,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La pregunta más frecuente sobre SQLite en servidores es si aguanta concurrencia. La respuesta corta: aguanta muchas más lecturas de las que imaginas y bastantes escrituras, siempre que entiendas su regla fundamental. **Solo una transacción de escritura puede estar activa a la vez** en toda la base. Todo el diseño de una aplicación concurrente con SQLite gira alrededor de esa regla.",
        },
        { type: "h2", text: "El modelo: muchos lectores, un escritor" },
        {
          type: "p",
          text: "En modo WAL, cualquier número de conexiones puede leer en paralelo mientras una escribe. Las escrituras se serializan: si una conexión tiene el bloqueo de escritura, las demás esperan (con `busy_timeout`) o reciben `SQLITE_BUSY`. Como una transacción de escritura típica dura microsegundos o pocos milisegundos, una sola base puede procesar miles de escrituras por segundo... siempre que las transacciones sean cortas.",
        },
        {
          type: "list",
          items: [
            "**Transacciones cortas:** nada de llamadas HTTP, esperas de usuario ni cálculos pesados con el bloqueo de escritura tomado.",
            "**BEGIN IMMEDIATE:** toma el bloqueo al principio para que `busy_timeout` funcione y no haya fallos al subir de lectura a escritura.",
            "**Agrupar escrituras:** cien inserciones en una transacción cuestan casi lo mismo que una.",
            "**Un pool de lectura y una conexión de escritura:** muchas aplicaciones usan varias conexiones para leer y una sola dedicada a escribir, encolando las escrituras en la aplicación.",
          ],
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3, threading, queue

escrituras: "queue.Queue[tuple[str, tuple]]" = queue.Queue()

def escritor():
    con = sqlite3.connect("app.db", isolation_level=None)  # control manual
    con.execute("PRAGMA busy_timeout = 5000")
    while True:
        lote = [escrituras.get()]
        while not escrituras.empty() and len(lote) < 500:
            lote.append(escrituras.get_nowait())
        con.execute("BEGIN IMMEDIATE")
        try:
            for sql, params in lote:
                con.execute(sql, params)
            con.execute("COMMIT")
        except Exception:
            con.execute("ROLLBACK")
            raise

threading.Thread(target=escritor, daemon=True).start()
escrituras.put(("INSERT INTO visitas (ruta) VALUES (?)", ("/inicio",)))`,
          caption: "Un único hilo escritor que agrupa escrituras en lotes: sin contención entre escritores.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`SQLITE_BUSY` no es un error raro que puedas ignorar: es la señal de que dos escritores compitieron. Si lo ves en producción, revisa si hay transacciones largas, si falta `busy_timeout` o si estás usando `BEGIN DEFERRED` para escribir.",
        },
        { type: "h2", text: "Límites que conviene conocer" },
        {
          type: "list",
          items: [
            "**Tamaño de la base:** el máximo teórico ronda los 281 TB; en la práctica funciona bien con decenas o cientos de GB en un disco local rápido.",
            "**Tamaño de fila y cadena:** por defecto, un texto o blob puede tener hasta 1.000 millones de bytes (`SQLITE_MAX_LENGTH`), aunque guardar archivos grandes dentro de la base rara vez es buena idea.",
            "**Parámetros por sentencia:** hasta 32766 marcadores `?` desde la versión 3.32; los `IN` gigantes con miles de parámetros funcionan mejor con una tabla temporal o con `json_each(?)`.",
            "**Columnas:** 2000 por defecto por tabla.",
            "**Sin red:** no hay acceso remoto nativo; si varios servidores necesitan escribir la misma base, SQLite no es la herramienta (salvo servicios como Turso o D1 que añaden una capa encima).",
          ],
        },
        { type: "h2", text: "Cambiar el esquema" },
        {
          type: "p",
          text: "`ALTER TABLE` en SQLite es limitado: permite `RENAME TO`, `RENAME COLUMN` (3.25+), `ADD COLUMN` y `DROP COLUMN` (3.35+, con restricciones: no si la columna está indexada, es clave o participa en una FK). Para cualquier otro cambio, como modificar un tipo, añadir un `CHECK` o cambiar la clave primaria, se usa el **procedimiento de reconstrucción** recomendado por la documentación.",
        },
        {
          type: "code",
          lang: "sql",
          code: `PRAGMA foreign_keys = OFF;          -- fuera de la transacción
BEGIN IMMEDIATE;
CREATE TABLE pedidos_nueva (
  id        INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  total_cts INTEGER NOT NULL CHECK (total_cts >= 0)   -- restricción nueva
) STRICT;
INSERT INTO pedidos_nueva (id, cliente_id, total_cts)
  SELECT id, cliente_id, CAST(ROUND(total * 100) AS INTEGER) FROM pedidos;
DROP TABLE pedidos;
ALTER TABLE pedidos_nueva RENAME TO pedidos;
-- recrear índices, triggers y vistas que dependían de la tabla
PRAGMA foreign_key_check;          -- debe no devolver filas
COMMIT;
PRAGMA foreign_keys = ON;`,
          caption: "Reconstrucción de tabla: crear, copiar, borrar, renombrar y verificar, todo en una transacción.",
        },
        {
          type: "callout",
          tone: "info",
          text: "La reconstrucción reescribe la tabla completa con el bloqueo de escritura tomado. En tablas grandes de una aplicación en marcha, planifícala en una ventana de baja actividad o hazla por partes con una tabla nueva y doble escritura.",
        },
        {
          type: "p",
          text: "Para rendimiento general, recuerda las palancas en orden de impacto: transacciones agrupadas, índices correctos verificados con `EXPLAIN QUERY PLAN`, WAL con `synchronous = NORMAL`, sentencias preparadas reutilizadas y una caché adecuada. Y mide con datos reales antes de concluir que SQLite «no escala»: en muchos casos el cuello de botella está en el patrón de acceso, no en el motor.",
        },
      ],
      keyTakeaways: [
        "SQLite admite muchos lectores concurrentes pero solo un escritor a la vez.",
        "Transacciones cortas, BEGIN IMMEDIATE, busy_timeout y lotes de escritura evitan SQLITE_BUSY.",
        "Conoce los límites: tamaño de base, parámetros por sentencia y ausencia de acceso por red.",
        "Los cambios de esquema que ALTER TABLE no soporta se hacen reconstruyendo la tabla en una transacción.",
      ],
    },

    // ───────────────────────────── EN PRODUCCIÓN ─────────────────────────────
    {
      slug: "sqlite-backups-replicacion-y-operacion",
      title: "Backups, replicación y operación de SQLite en producción",
      summary:
        "Haz copias consistentes con la API de backup y VACUUM INTO, replica con Litestream, verifica integridad y monitoriza SQLite en producción.",
      skillId: "sqlite",
      level: "avanzado",
      minutes: 16,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Que la base sea un archivo hace que las copias de seguridad parezcan triviales: `cp app.db backup.db`. Esa intuición es peligrosa. Copiar el archivo mientras la aplicación escribe puede producir una copia corrupta, y en modo WAL los datos más recientes ni siquiera están en el archivo principal. En esta lección verás las formas correctas de proteger, replicar y operar una base SQLite.",
        },
        { type: "h2", text: "Por qué cp no es un backup" },
        {
          type: "list",
          items: [
            "Si una transacción se confirma mientras copias, parte del archivo copiado es de antes y parte de después: una mezcla inconsistente.",
            "En modo WAL, las transacciones confirmadas pueden estar todavía en el archivo `-wal`. Copiar solo `app.db` las pierde.",
            "Copiar los tres archivos (`.db`, `-wal`, `-shm`) por separado tampoco es atómico.",
          ],
        },
        { type: "h2", text: "Formas correctas de copiar" },
        {
          type: "code",
          lang: "bash",
          code: `# 1) La CLI con la API de backup en línea (consistente aunque haya escrituras)
sqlite3 app.db ".backup '/backups/app-$(date +%F).db'"

# 2) VACUUM INTO: copia compacta y desfragmentada (SQLite 3.27+)
sqlite3 app.db "VACUUM INTO '/backups/app-compacta.db'"

# 3) Verificar la copia antes de darla por buena
sqlite3 /backups/app-compacta.db "PRAGMA integrity_check;"`,
        },
        {
          type: "p",
          text: "La **API de backup** (`sqlite3_backup_*` en C, `con.backup()` en Python, `.backup` en la CLI) copia la base página a página dentro de una transacción de lectura, así que obtienes una instantánea consistente. `VACUUM INTO` genera además un archivo sin espacio libre, a menudo más pequeño. Ambos leen a través de SQLite, por lo que incluyen lo que esté en el WAL.",
        },
        {
          type: "code",
          lang: "python",
          code: `import sqlite3

origen = sqlite3.connect("app.db")
destino = sqlite3.connect("/backups/app.db")
with destino:
    origen.backup(destino, pages=1024)  # copia por bloques, cede el bloqueo entre bloques
destino.close()
origen.close()`,
        },
        { type: "h2", text: "Replicación continua" },
        {
          type: "p",
          text: "Un backup diario implica que puedes perder hasta un día de datos. **Litestream** es una herramienta de código abierto que se ejecuta junto a tu aplicación, lee el WAL a medida que crece y envía los cambios a un almacenamiento de objetos (S3, GCS, Azure Blob o compatible) cada pocos segundos. Si el servidor muere, restauras la base a un punto muy reciente. Para réplicas de lectura en varios nodos existen opciones como LiteFS o los servicios gestionados basados en libSQL.",
        },
        {
          type: "code",
          lang: "yaml",
          code: `# litestream.yml
dbs:
  - path: /data/app.db
    replicas:
      - type: s3
        bucket: mi-empresa-backups
        path: app
        region: us-east-1
        retention: 168h   # conservar una semana de historial`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un backup que nunca has restaurado es solo una esperanza. Automatiza una prueba periódica: restaura la última copia en un entorno aislado, ejecuta `PRAGMA integrity_check` y algunas consultas de control que comparen conteos con producción.",
        },
        {
          type: "p",
          text: "Desde la versión 3.47 la distribución incluye además `sqlite3_rsync`, una utilidad que sincroniza una copia remota transfiriendo solo las páginas que cambiaron, útil para mantener una réplica de solo lectura en otra máquina por SSH sin copiar la base completa cada vez. Sea cual sea el método, define con tu equipo dos números antes de elegir: cuántos datos puedes permitirte perder (RPO) y cuánto tiempo puede durar la restauración (RTO).",
        },
        { type: "h2", text: "Mantenimiento: VACUUM y espacio libre" },
        {
          type: "p",
          text: "Cuando borras filas, SQLite marca sus páginas como libres y las reutiliza, pero el archivo no encoge. `VACUUM` reconstruye la base completa y recupera el espacio, aunque necesita espacio temporal de hasta el doble del tamaño y toma el bloqueo de escritura durante todo el proceso. La alternativa es `PRAGMA auto_vacuum = INCREMENTAL` (debe configurarse al crear la base o seguido de un `VACUUM`) y ejecutar `PRAGMA incremental_vacuum(N)` en momentos tranquilos.",
        },
        { type: "h2", text: "Qué monitorizar" },
        {
          type: "list",
          items: [
            "**Tamaño del archivo `-wal`:** si crece sin parar, hay lectores que impiden el checkpoint.",
            "**Errores SQLITE_BUSY y tiempos de espera:** indican contención entre escritores.",
            "**Latencia de consultas lentas:** registra las que superen un umbral junto a su plan.",
            "**Espacio en disco:** el WAL, los archivos temporales y `VACUUM` necesitan margen.",
            "**Integridad:** `PRAGMA quick_check` periódico y alertas si devuelve algo distinto de `ok`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Si despliegas en contenedores, pon la base en un volumen persistente con disco local (no en la capa efímera del contenedor ni en un sistema de archivos de red) y asegúrate de que solo una instancia de la aplicación escriba en él.",
        },
      ],
      keyTakeaways: [
        "Copiar el archivo con cp mientras se usa puede dar copias inconsistentes, sobre todo en modo WAL.",
        "Usa la API de backup (.backup, con.backup) o VACUUM INTO y verifica cada copia con integrity_check.",
        "Litestream replica el WAL a almacenamiento de objetos para perder solo segundos de datos.",
        "Monitoriza el tamaño del WAL, los SQLITE_BUSY, el disco y la integridad, y ensaya restauraciones.",
      ],
    },
    {
      slug: "sqlite-seguridad-y-buenas-practicas",
      title: "Seguridad y buenas prácticas con SQLite",
      summary:
        "Evita inyección SQL, protege el archivo, cifra con SQLCipher, abre bases no confiables de forma segura y aplica buenas prácticas.",
      skillId: "sqlite",
      level: "avanzado",
      minutes: 16,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "SQLite no tiene usuarios, contraseñas ni permisos: quien puede leer el archivo puede leer todos los datos, y quien puede escribirlo puede cambiarlos. Eso desplaza la seguridad a otros lugares: el código que construye las consultas, los permisos del sistema de archivos, el cifrado y el cuidado al abrir archivos que no has creado tú. Esta lección cubre cada uno.",
        },
        { type: "h2", text: "Inyección SQL: siempre parámetros" },
        {
          type: "p",
          text: "La inyección SQL funciona igual que en cualquier motor: si concatenas datos del usuario en el texto de la consulta, el usuario puede cambiar la consulta. Todos los drivers de SQLite admiten marcadores `?`, `?NNN`, `:nombre`, `@nombre` y `$nombre`. Úsalos siempre para valores.",
        },
        {
          type: "code",
          lang: "python",
          code: `# Vulnerable
con.execute(f"SELECT * FROM notas WHERE autor = '{autor}'")

# Correcto: parámetros posicionales o con nombre
con.execute("SELECT * FROM notas WHERE autor = ?", (autor,))
con.execute("SELECT * FROM notas WHERE autor = :autor AND año = :año",
            {"autor": autor, "año": 2026})

# Listas variables: json_each evita construir IN (?, ?, ...) a mano
import json
con.execute("SELECT * FROM notas WHERE id IN (SELECT value FROM json_each(?))",
            (json.dumps(ids),))`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Ten especial cuidado con `executescript()` y APIs similares que ejecutan varias sentencias: no admiten parámetros y una inyección ahí permite encadenar `DROP TABLE` o `ATTACH`. Nunca les pases texto que contenga datos externos.",
        },
        { type: "h2", text: "Proteger el archivo" },
        {
          type: "list",
          items: [
            "**Permisos:** el archivo y su directorio deben ser accesibles solo por el usuario del proceso (por ejemplo `chmod 600` y `700`). SQLite crea `-wal`, `-shm` y `-journal` en el mismo directorio, que también contienen datos.",
            "**Fuera del directorio web:** nunca guardes la base dentro de una carpeta que tu servidor web sirve como archivos estáticos; se ha filtrado más de una base completa con una simple descarga.",
            "**Copias de seguridad:** contienen los mismos datos; cífralas y restringe su acceso.",
            "**Datos borrados:** al hacer `DELETE` el contenido puede quedar en páginas libres. `PRAGMA secure_delete = ON` sobrescribe con ceros lo borrado, a cambio de más escrituras.",
          ],
        },
        { type: "h2", text: "Cifrado" },
        {
          type: "p",
          text: "SQLite estándar **no cifra** el archivo. En móviles y escritorio, donde un dispositivo robado expone la base, las opciones son el cifrado de disco del sistema operativo (activo por defecto en iOS y Android modernos), **SQLCipher** (de código abierto, cifra cada página con AES-256 y es compatible con la API de SQLite) o la extensión oficial de pago SEE. La clave nunca debe estar escrita en el código: guárdala en el llavero del sistema (Keychain en iOS, Keystore en Android).",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Con SQLCipher, lo primero tras abrir la conexión:
PRAGMA key = 'clave-obtenida-del-llavero-del-sistema';
-- A partir de aquí, la base se usa con normalidad.
SELECT count(*) FROM sqlite_schema;   -- falla si la clave es incorrecta`,
        },
        { type: "h2", text: "Abrir bases de datos no confiables" },
        {
          type: "p",
          text: "Si tu aplicación abre archivos SQLite que proporciona el usuario (importar un documento, un backup subido, un archivo descargado), trata ese archivo como entrada hostil. Un archivo manipulado puede contener vistas y triggers con SQL inesperado, o estructuras corruptas diseñadas para provocar errores.",
        },
        {
          type: "list",
          items: [
            "Ejecuta `PRAGMA trusted_schema = OFF` para que funciones con efectos secundarios no se ejecuten desde vistas, triggers o columnas generadas del archivo.",
            "Activa el modo defensivo (`SQLITE_DBCONFIG_DEFENSIVE`), que impide que el SQL modifique el esquema interno o corrompa la base intencionadamente.",
            "Ejecuta `PRAGMA integrity_check` antes de procesar el contenido y limita el tamaño del archivo aceptado.",
            "Mantén desactivada la carga de extensiones (`load_extension`), que viene desactivada por defecto, y no habilites `ATTACH` de rutas que elija el usuario.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Mantén SQLite actualizado. El proyecto tiene una cobertura de pruebas excepcional, pero cada año se corrigen fallos que solo se explotan con SQL o archivos maliciosos. Si dependes de la versión del sistema operativo, comprueba cuál usas con `SELECT sqlite_version()` y valora incluir tu propia copia.",
        },
        { type: "h2", text: "Buenas prácticas resumidas" },
        {
          type: "list",
          ordered: true,
          items: [
            "Tablas `STRICT`, `NOT NULL` por defecto y `CHECK` para reglas de dominio.",
            "Al abrir cada conexión: `foreign_keys = ON`, `busy_timeout`, WAL y `synchronous = NORMAL` o `FULL` según la durabilidad que necesites.",
            "Transacciones `BEGIN IMMEDIATE` cortas para escribir y escrituras agrupadas.",
            "Sentencias preparadas siempre, reutilizadas cuando sea posible.",
            "Backups con la API de backup o `VACUUM INTO`, replicación continua y restauraciones ensayadas.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Escribe un test de arranque que abra la base como lo hace tu aplicación y compruebe `PRAGMA foreign_keys`, `journal_mode` y `sqlite_version()`. Detecta en segundos configuraciones olvidadas que en producción tardarían meses en manifestarse.",
        },
      ],
      keyTakeaways: [
        "SQLite no tiene control de acceso: la seguridad depende del código, los permisos del archivo y el cifrado.",
        "Usa siempre parámetros y nunca pases datos externos a executescript ni a pragmas.",
        "Cifra con SQLCipher o SEE cuando el dispositivo pueda caer en otras manos y guarda la clave en el llavero.",
        "Abre archivos no confiables con trusted_schema = OFF, modo defensivo e integrity_check previo.",
      ],
    },
  ],
};

export default track;
