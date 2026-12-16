import type { Track } from "../types";

const track: Track = {
  slug: "mysql",
  title: "MySQL 8.4 de cero a producción",
  description:
    "Aprende MySQL 8.4 LTS como lo usan los equipos de ingeniería: InnoDB por dentro, índices, EXPLAIN, transacciones, bloqueos, replicación con GTID, backups, tuning y seguridad.",
  kind: "tecnologia",
  icon: "🐬",
  skillIds: ["mysql"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "mysql-arquitectura-e-innodb",
      title: "Arquitectura de MySQL e InnoDB",
      summary:
        "Cómo está construido MySQL 8.4: capa SQL, motores de almacenamiento, InnoDB, buffer pool, redo log, undo log y doublewrite buffer.",
      skillId: "mysql",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "MySQL es la base de datos relacional de código abierto más desplegada del mundo y el corazón de muchísimas aplicaciones web. MySQL 8.4 es la versión **LTS** (soporte a largo plazo) actual, pensada para producción estable, mientras que la rama 9.x es la de innovación. Antes de escribir consultas conviene entender las capas que hay entre tu `SELECT` y el disco.",
        },
        { type: "h2", text: "Dos capas: servidor SQL y motor de almacenamiento" },
        {
          type: "p",
          text: "MySQL separa la **capa de servidor** —conexiones, parser, optimizador, caché de metadatos, replicación y binary log— de los **motores de almacenamiento**, que deciden cómo se guardan y leen los datos. Esta arquitectura enchufable explica por qué existen InnoDB, MyISAM, MEMORY o NDB. Hoy, para cualquier tabla con datos de negocio, la respuesta es **InnoDB**: transaccional, con bloqueo por fila, recuperación ante caídas y claves foráneas.",
        },
        {
          type: "p",
          text: "A diferencia de PostgreSQL, MySQL usa **un hilo por conexión** dentro de un único proceso `mysqld`. Crear conexiones es más barato que en un modelo multiproceso, pero miles de conexiones activas siguen generando contención; por eso se limita `max_connections` y se usan pools en la aplicación o proxies como ProxySQL o MySQL Router.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT VERSION();                         -- 8.4.x
SHOW ENGINES;                             -- InnoDB es DEFAULT
SHOW VARIABLES LIKE 'innodb_buffer_pool_size';
SHOW PROCESSLIST;                         -- conexiones e hilos activos

SELECT table_name, engine
FROM information_schema.tables
WHERE table_schema = 'tienda';`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si heredas tablas MyISAM, migra a InnoDB con `ALTER TABLE t ENGINE = InnoDB`. MyISAM no tiene transacciones, bloquea la tabla entera en cada escritura y puede corromperse ante una caída.",
        },
        { type: "h2", text: "El buffer pool" },
        {
          type: "p",
          text: "InnoDB organiza los datos en **páginas de 16 KB** y las mantiene en memoria en el **buffer pool**. Es, por lejos, el parámetro de rendimiento más importante: en un servidor dedicado se asigna típicamente entre el 50 % y el 75 % de la RAM. MySQL 8.4 incluso puede calcularlo solo si activas `innodb_dedicated_server`. Cuando el conjunto de datos activo cabe en el buffer pool, la mayoría de las lecturas no tocan el disco.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Tasa de aciertos aproximada del buffer pool
SELECT 1 - (
  (SELECT variable_value FROM performance_schema.global_status WHERE variable_name = 'Innodb_buffer_pool_reads') /
  (SELECT variable_value FROM performance_schema.global_status WHERE variable_name = 'Innodb_buffer_pool_read_requests')
) AS hit_ratio;`,
        },
        { type: "h2", text: "Redo log, undo log y doublewrite" },
        {
          type: "list",
          items: [
            "**Redo log:** registro secuencial de cambios físicos en páginas. Al hacer `COMMIT` basta con persistir el redo; las páginas sucias se escriben después. Tras una caída, InnoDB lo reproduce. En 8.4 su tamaño se controla con `innodb_redo_log_capacity` y puede cambiarse en caliente.",
            "**Undo log:** guarda la versión anterior de cada fila modificada. Sirve para hacer `ROLLBACK` y para que otras transacciones lean versiones consistentes (MVCC). El hilo de **purge** lo limpia cuando ya nadie lo necesita.",
            "**Doublewrite buffer:** antes de escribir una página en su lugar, InnoDB la escribe en un área aparte. Así, si el servidor se cae a mitad de una escritura de 16 KB, la página rota se puede reparar.",
            "**Binary log:** a nivel de servidor, no de InnoDB. Registra los cambios lógicos para replicación y recuperación a un punto en el tiempo.",
          ],
        },
        {
          type: "p",
          text: "La durabilidad completa depende de dos parámetros: `innodb_flush_log_at_trx_commit = 1` (fsync del redo en cada commit) y `sync_binlog = 1` (fsync del binlog en cada commit). Son los valores por defecto y deberías mantenerlos en el primario; relajarlos aumenta el rendimiento de escritura a cambio de poder perder transacciones confirmadas ante una caída del sistema operativo.",
        },
        {
          type: "callout",
          tone: "info",
          text: "El commit en MySQL coordina redo log y binary log con un protocolo de dos fases interno, de modo que ambos registros siempre coinciden. Por eso una réplica nunca recibe una transacción que el primario revirtió al recuperarse.",
        },
        { type: "h2", text: "Archivos en disco" },
        {
          type: "p",
          text: "Con `innodb_file_per_table` (activo por defecto) cada tabla vive en su propio archivo `.ibd` dentro del directorio de datos. Desde MySQL 8.0 el diccionario de datos es transaccional y está almacenado en InnoDB, lo que hace que el DDL sea atómico: un `CREATE TABLE` o `DROP TABLE` interrumpido no deja restos a medias.",
        },
      ],
      keyTakeaways: [
        "MySQL separa la capa SQL de los motores de almacenamiento; usa InnoDB para todo dato de negocio.",
        "El buffer pool es la caché principal; en servidores dedicados ocupa del 50 % al 75 % de la RAM.",
        "Redo log da durabilidad, undo log da rollback y MVCC, doublewrite protege contra páginas rotas.",
        "Mantén `innodb_flush_log_at_trx_commit = 1` y `sync_binlog = 1` en el primario.",
      ],
    },
    {
      slug: "mysql-tipos-de-datos-y-utf8mb4",
      title: "Tipos de datos, charsets y utf8mb4",
      summary:
        "Enteros, DECIMAL, VARCHAR, DATETIME vs TIMESTAMP, JSON y por qué siempre debes usar utf8mb4 con una collation adecuada en MySQL 8.4.",
      skillId: "mysql",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En MySQL el tipo de una columna afecta mucho más que la validación: determina el tamaño de cada fila, cuántas filas caben en una página de 16 KB, el tamaño de todos los índices secundarios (que copian la clave primaria) y cómo se comparan y ordenan los textos. Un mal tipo elegido hoy es un `ALTER TABLE` de horas mañana.",
        },
        { type: "h2", text: "Numéricos" },
        {
          type: "list",
          items: [
            "**`TINYINT`, `SMALLINT`, `INT`, `BIGINT`:** 1, 2, 4 y 8 bytes. Con `UNSIGNED` duplicas el rango positivo. Para claves primarias de tablas que crecen usa `BIGINT UNSIGNED`.",
            "**`DECIMAL(p, s)`:** exacto, obligatorio para dinero. `FLOAT` y `DOUBLE` son aproximados.",
            "**`BOOLEAN`:** es un alias de `TINYINT(1)`; acepta cualquier entero, así que añade un `CHECK` si quieres solo 0 y 1.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "El ancho de visualización de enteros como `INT(11)` está obsoleto y no limita nada: `INT(1)` guarda el mismo rango que `INT`. Simplemente escribe `INT` o `BIGINT`.",
        },
        { type: "h2", text: "Texto y binarios" },
        {
          type: "p",
          text: "`VARCHAR(n)` guarda hasta `n` **caracteres** con un prefijo de longitud; `CHAR(n)` rellena con espacios. `TEXT` y sus variantes se almacenan fuera de la página cuando son grandes y tienen limitaciones: solo aceptan un `DEFAULT` escrito como expresión entre paréntesis y únicamente se indexan por prefijo. Para hashes o UUID binarios usa `BINARY(16)` o `VARBINARY`, que comparan byte a byte.",
        },
        { type: "h2", text: "utf8mb4: la única opción sensata" },
        {
          type: "p",
          text: "Por razones históricas, el charset `utf8` de MySQL era en realidad `utf8mb3`: solo admite hasta 3 bytes por carácter y **no puede guardar emojis** ni muchos caracteres de idiomas asiáticos. `utf8mb4` es UTF-8 real con hasta 4 bytes. Desde MySQL 8.0 es el charset por defecto, con la collation `utf8mb4_0900_ai_ci`, basada en Unicode 9.0, insensible a acentos (`ai`) y a mayúsculas (`ci`).",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE DATABASE tienda CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;

CREATE TABLE clientes (
  id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email      VARCHAR(255) NOT NULL,
  nombre     VARCHAR(120) NOT NULL,
  -- comparación exacta: distingue mayúsculas y acentos
  codigo     VARCHAR(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
  saldo      DECIMAL(12,2) NOT NULL DEFAULT 0.00,
  creado_en  DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (id),
  UNIQUE KEY uk_clientes_email (email)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;

SELECT 'José' = 'jose';   -- 1 con utf8mb4_0900_ai_ci`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La collation afecta a `UNIQUE`: con `_ai_ci`, `José@x.com` y `jose@x.com` son duplicados. Suele ser lo deseado para emails, pero no para códigos sensibles a mayúsculas. Además, la conexión debe usar el mismo charset: configura tu driver con `utf8mb4` o verás caracteres corruptos.",
        },
        { type: "h2", text: "Fechas y horas" },
        {
          type: "p",
          text: "`DATETIME` guarda una fecha y hora tal cual, sin zona horaria, con rango hasta el año 9999. `TIMESTAMP` se convierte a UTC al guardar y a la zona de la sesión al leer, pero solo llega hasta 2038-01-19. Una práctica sólida es usar `DATETIME(3)` o `DATETIME(6)` guardando siempre en UTC desde la aplicación y fijar `time_zone = '+00:00'` en las conexiones.",
        },
        { type: "h2", text: "JSON y columnas generadas" },
        {
          type: "p",
          text: "El tipo `JSON` valida el documento y lo guarda en un formato binario eficiente. No se indexa directamente: se crea una **columna generada** que extrae el valor y se indexa esa columna, o un **índice funcional**. Para arrays existen los **índices multivalor** con `MEMBER OF` y `JSON_CONTAINS`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE productos (
  id        BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
  atributos JSON NOT NULL,
  marca     VARCHAR(80) AS (atributos->>'$.marca') STORED,
  INDEX idx_marca (marca),
  INDEX idx_tags ((CAST(atributos->'$.tags' AS CHAR(40) ARRAY)))
);

SELECT id FROM productos WHERE marca = 'Acme';
SELECT id FROM productos WHERE 'oferta' MEMBER OF (atributos->'$.tags');`,
        },
        {
          type: "p",
          text: "Las columnas generadas pueden ser `VIRTUAL` (se calculan al leer y no ocupan espacio en la fila) o `STORED` (se calculan al escribir y se guardan). Ambas se pueden indexar en InnoDB; `STORED` conviene cuando la expresión es costosa o cuando necesitas que la columna participe en una clave foránea.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Evita `ENUM` para listas que cambian: agregar un valor en medio requiere `ALTER TABLE`, y ordena por posición interna, no alfabéticamente. Una tabla de catálogo o un `VARCHAR` con `CHECK` suelen envejecer mejor.",
        },
      ],
      keyTakeaways: [
        "Usa `BIGINT UNSIGNED` para claves que crecen y `DECIMAL` para dinero.",
        "`utf8` en MySQL es `utf8mb3`; usa siempre `utf8mb4`, el predeterminado desde 8.0.",
        "La collation define igualdad y orden, y por tanto qué valores choca un `UNIQUE`.",
        "Prefiere `DATETIME` en UTC a `TIMESTAMP`, que termina en 2038.",
        "Indexa JSON con columnas generadas, índices funcionales o índices multivalor.",
      ],
    },
    {
      slug: "mysql-indices-clustered-y-secundarios",
      title: "Índices en InnoDB: clustered, secundarios y cubrientes",
      summary:
        "Cómo InnoDB organiza la tabla por la clave primaria, índices secundarios y compuestos, la regla del prefijo izquierdo e índices cubrientes.",
      skillId: "mysql",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "En InnoDB la tabla **es** un índice. Entender esto cambia la forma en que eliges claves primarias, diseñas índices compuestos y lees un plan de ejecución. Es probablemente el concepto más rentable de toda la ruta.",
        },
        { type: "h2", text: "El índice clustered" },
        {
          type: "p",
          text: "InnoDB guarda las filas completas en las hojas de un árbol B+ ordenado por la **clave primaria**: el índice clustered. Buscar por PK es un único descenso por el árbol. Si no defines PK, InnoDB usa el primer `UNIQUE NOT NULL` o crea una clave oculta de 6 bytes, algo que siempre debes evitar porque no puedes usarla y complica la replicación.",
        },
        {
          type: "list",
          items: [
            "**PK autoincremental (`BIGINT AUTO_INCREMENT`):** las inserciones van al final del árbol, las páginas se llenan secuencialmente y la fragmentación es mínima.",
            "**UUID v4 aleatorio como PK:** cada inserción cae en un lugar aleatorio, provoca divisiones de página, llena menos el buffer pool y agranda todos los índices secundarios. Si necesitas UUID, usa versiones ordenadas por tiempo y guárdalos en `BINARY(16)` con `UUID_TO_BIN(uuid, 1)`.",
            "**PK corta:** cada índice secundario copia la PK, así que una PK de 4 u 8 bytes ahorra muchísimo espacio frente a una compuesta de varias columnas de texto.",
          ],
        },
        { type: "h2", text: "Índices secundarios" },
        {
          type: "p",
          text: "Un índice secundario es otro árbol B+ cuyas hojas guardan las columnas indexadas **más la clave primaria**. Buscar por un índice secundario implica dos pasos: encontrar la PK en el índice y luego bajar por el clustered para traer la fila completa. Si la consulta devuelve muchas filas, esos saltos pueden costar más que leer la tabla entera, y el optimizador lo sabe.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE pedidos (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  cliente_id  BIGINT UNSIGNED NOT NULL,
  estado      VARCHAR(20) NOT NULL,
  total       DECIMAL(12,2) NOT NULL,
  creado_en   DATETIME(3) NOT NULL,
  PRIMARY KEY (id),
  KEY idx_cliente_estado_fecha (cliente_id, estado, creado_en),
  CONSTRAINT fk_pedidos_cliente FOREIGN KEY (cliente_id) REFERENCES clientes (id)
) ENGINE = InnoDB;`,
          caption: "En InnoDB, una FOREIGN KEY necesita un índice en la columna; si no existe, MySQL lo crea, y aquí lo reutiliza.",
        },
        { type: "h2", text: "Índices compuestos y el prefijo izquierdo" },
        {
          type: "p",
          text: "Un índice sobre `(cliente_id, estado, creado_en)` está ordenado primero por cliente, dentro de cada cliente por estado y dentro de cada estado por fecha. Sirve para cualquier **prefijo izquierdo**: `cliente_id`; `cliente_id` y `estado`; o las tres. No sirve para buscar solo por `estado` o solo por `creado_en`.",
        },
        {
          type: "list",
          items: [
            "Pon primero las columnas comparadas por **igualdad** y al final la de **rango u orden**.",
            "Una vez que una columna se usa con un rango (`>`, `BETWEEN`, `LIKE 'a%'`), las columnas siguientes ya no ayudan a filtrar en el árbol, aunque Index Condition Pushdown puede evaluarlas sin ir a la tabla.",
            "Si filtras por igualdad en las primeras columnas y ordenas por la siguiente, MySQL evita el `filesort`.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Usa las tres columnas del índice y no necesita ordenar
SELECT id, total FROM pedidos
WHERE cliente_id = 42 AND estado = 'pagado'
ORDER BY creado_en DESC
LIMIT 20;

-- No puede usar idx_cliente_estado_fecha para filtrar: falta el prefijo
SELECT id FROM pedidos WHERE estado = 'pagado';`,
        },
        { type: "h2", text: "Índices cubrientes" },
        {
          type: "p",
          text: "Si todas las columnas que la consulta necesita están en el índice secundario (recuerda que la PK siempre lo está), MySQL responde sin visitar el clustered. En `EXPLAIN` lo verás como `Using index` en la columna Extra. Es una de las optimizaciones más poderosas para consultas muy frecuentes.",
        },
        {
          type: "p",
          text: "Un ejemplo típico: la pantalla de pedidos de un cliente pide `SELECT id, estado, creado_en FROM pedidos WHERE cliente_id = ?`. El índice `(cliente_id, estado, creado_en)` ya contiene todas esas columnas más `id`, así que la consulta se resuelve leyendo unas pocas páginas contiguas del índice. Añadir `total` a la lista del `SELECT` obligaría a visitar el clustered por cada fila; si esa consulta es crítica, podrías extender el índice con `total` al final, aceptando un índice algo más grande y escrituras un poco más caras.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "MySQL 8 soporta índices descendentes reales (`KEY (cliente_id, creado_en DESC)`), índices invisibles para probar si puedes borrar uno sin riesgo (`ALTER TABLE pedidos ALTER INDEX idx_x INVISIBLE`) e índices funcionales sobre expresiones como `((LOWER(email)))`.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Aplicar una función a una columna indexada en el `WHERE` (`WHERE DATE(creado_en) = '2026-05-01'`) impide usar el índice. Reescribe como rango: `creado_en >= '2026-05-01' AND creado_en < '2026-05-02'`.",
        },
      ],
      keyTakeaways: [
        "En InnoDB la tabla es un árbol B+ ordenado por la PK: elige una PK corta y creciente.",
        "Los índices secundarios guardan la PK y requieren un segundo salto para traer la fila.",
        "En índices compuestos aplica la regla del prefijo izquierdo: igualdad primero, rango al final.",
        "Un índice cubriente evita visitar la tabla y aparece como `Using index` en EXPLAIN.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "mysql-explain-y-optimizacion-de-consultas",
      title: "EXPLAIN, EXPLAIN ANALYZE y optimización de consultas",
      summary:
        "Lee planes de MySQL 8.4: columnas type, key, rows y Extra, el formato TREE, EXPLAIN ANALYZE, el slow query log y performance_schema.",
      skillId: "mysql",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El optimizador de MySQL elige, para cada consulta, el orden de las tablas, los índices y los algoritmos de join basándose en estadísticas y en un modelo de costos. Cuando se equivoca o no tiene buenos índices, una consulta de milisegundos se vuelve de segundos. `EXPLAIN` te muestra el plan; `EXPLAIN ANALYZE` te dice qué pasó realmente.",
        },
        { type: "h2", text: "El EXPLAIN tradicional" },
        {
          type: "code",
          lang: "sql",
          code: `EXPLAIN
SELECT p.id, p.total, c.nombre
FROM pedidos p
JOIN clientes c ON c.id = p.cliente_id
WHERE p.estado = 'pagado' AND p.creado_en >= '2026-11-01'
ORDER BY p.creado_en DESC
LIMIT 50;`,
        },
        {
          type: "list",
          items: [
            "**`type`:** tipo de acceso, de mejor a peor: `const` / `eq_ref` (una fila por PK o UNIQUE), `ref` (igualdad sobre índice no único), `range` (rango de índice), `index` (recorre todo el índice) y `ALL` (escaneo completo de la tabla).",
            "**`possible_keys` y `key`:** índices candidatos y el elegido. `key` nulo con muchas filas es una señal de alarma.",
            "**`key_len`:** cuántos bytes del índice se usan; te dice cuántas columnas de un índice compuesto se aprovechan.",
            "**`rows` y `filtered`:** filas que estima examinar y porcentaje que pasará las condiciones restantes.",
            "**`Extra`:** `Using index` (cubriente), `Using where`, `Using index condition` (ICP), `Using filesort` (ordena aparte) y `Using temporary` (tabla temporal).",
          ],
        },
        { type: "h2", text: "Formato TREE y EXPLAIN ANALYZE" },
        {
          type: "p",
          text: "`EXPLAIN FORMAT=TREE` muestra el plan como un árbol de iteradores, más fácil de leer en joins complejos. `EXPLAIN ANALYZE` **ejecuta** la consulta y añade para cada nodo el tiempo hasta la primera fila, el tiempo total, las filas reales y el número de iteraciones (`loops`). Compara estimaciones con la realidad: ahí aparecen los problemas.",
        },
        {
          type: "code",
          lang: "text",
          code: `-> Limit: 50 row(s)  (actual time=0.42..1.9 rows=50 loops=1)
    -> Nested loop inner join  (cost=310 rows=420) (actual time=0.41..1.88 rows=50 loops=1)
        -> Index range scan on p using idx_estado_fecha over ('pagado','2026-11-01' <= creado_en)
           (reverse)  (cost=150 rows=420) (actual time=0.3..0.9 rows=50 loops=1)
        -> Single-row index lookup on c using PRIMARY (id=p.cliente_id)
           (cost=0.25 rows=1) (actual time=0.01..0.01 rows=1 loops=50)`,
          caption: "Salida de EXPLAIN ANALYZE: un índice sobre (estado, creado_en) recorrido en reversa evita el filesort.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "`EXPLAIN ANALYZE` ejecuta la consulta completa. En una consulta pesada sobre producción puede tardar minutos y consumir recursos; pruébala en una réplica o con datos representativos.",
        },
        {
          type: "p",
          text: "Un patrón que debes reconocer al instante es `type: ALL` con `rows` en millones en una tabla que se consulta por una columna concreta: falta un índice. Otro es `Using temporary; Using filesort` en un `GROUP BY` u `ORDER BY` sobre muchas filas, que indica que MySQL materializa y ordena resultados intermedios; un índice cuyo orden coincida con el del agrupamiento suele eliminarlos. Y si `key_len` muestra que solo se usa la primera columna de tu índice compuesto, revisa el orden de las columnas o el tipo de comparación.",
        },
        { type: "h2", text: "Encontrar las consultas que importan" },
        {
          type: "p",
          text: "No optimices a ciegas. Activa el **slow query log** con un umbral bajo (por ejemplo `long_query_time = 0.5`) y analízalo con `pt-query-digest`, o consulta directamente `performance_schema`, que agrega estadísticas por consulta normalizada. El esquema `sys` ofrece vistas listas para usar.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT digest_text,
       count_star                    AS ejecuciones,
       ROUND(sum_timer_wait / 1e12, 2) AS segundos_totales,
       sum_rows_examined             AS filas_examinadas,
       sum_rows_sent                 AS filas_enviadas
FROM performance_schema.events_statements_summary_by_digest
ORDER BY sum_timer_wait DESC
LIMIT 10;

-- Índices que no se usan desde el último reinicio
SELECT * FROM sys.schema_unused_indexes;`,
        },
        { type: "h2", text: "Optimizaciones típicas" },
        {
          type: "list",
          ordered: true,
          items: [
            "Crea el índice compuesto correcto: igualdad, luego rango u orden, y considera hacerlo cubriente.",
            "Evita funciones sobre columnas indexadas y comparaciones con tipos distintos (comparar un `VARCHAR` con un número obliga a convertir cada fila).",
            "Reemplaza paginación con `OFFSET` grande por paginación por cursor: `WHERE id < ? ORDER BY id DESC LIMIT 50`.",
            "Selecciona solo las columnas necesarias; `SELECT *` impide índices cubrientes y mueve más datos.",
            "Actualiza estadísticas con `ANALYZE TABLE` y, para columnas sin índice con distribución sesgada, crea histogramas con `ANALYZE TABLE t UPDATE HISTOGRAM ON col`.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Los hints del optimizador (`/*+ INDEX(p idx_x) */`, `/*+ JOIN_ORDER(...) */`) son un último recurso: congelan una decisión que puede dejar de ser buena cuando cambien los datos. Prefiere arreglar índices y estadísticas.",
        },
      ],
      keyTakeaways: [
        "En EXPLAIN revisa `type`, `key`, `rows` y `Extra`; `ALL` y `Using filesort` en tablas grandes son alertas.",
        "`EXPLAIN ANALYZE` ejecuta la consulta y muestra tiempos y filas reales por nodo.",
        "Prioriza por tiempo total con el slow log o `performance_schema`, no por intuición.",
        "Evita funciones sobre columnas indexadas y `OFFSET` gigantes; usa paginación por cursor.",
      ],
    },
    {
      slug: "mysql-joins-ctes-y-funciones-de-ventana",
      title: "Joins, CTEs y funciones de ventana en MySQL 8",
      summary:
        "Algoritmos de join de MySQL, LEFT JOIN y anti-joins, CTEs recursivas, funciones de ventana y LATERAL para reportes en una sola consulta.",
      skillId: "mysql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Durante años, MySQL obligó a resolver rankings o jerarquías con variables de sesión y trucos frágiles. Desde la versión 8.0 tienes CTEs, CTEs recursivas, funciones de ventana y joins laterales estándar. Esta lección cubre cómo usarlos bien y cómo ejecuta MySQL los joins por debajo.",
        },
        { type: "h2", text: "Tipos de join y cómo los ejecuta MySQL" },
        {
          type: "p",
          text: "`INNER JOIN` devuelve solo los pares que coinciden; `LEFT JOIN` conserva todas las filas de la izquierda y rellena con `NULL` las que no tienen pareja. MySQL no soporta `FULL OUTER JOIN`; se emula con `LEFT JOIN ... UNION ... RIGHT JOIN`. En la ejecución, MySQL usa **nested loop** con índices cuando la tabla interna tiene un índice en la columna de unión, y **hash join** (desde 8.0.18) cuando no lo tiene, en lugar del antiguo block nested loop.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Anti-join: clientes que nunca compraron
SELECT c.id, c.nombre
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE p.id IS NULL;

-- Equivalente, a menudo más claro
SELECT c.id, c.nombre
FROM clientes c
WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Cuidado con `NOT IN (subconsulta)`: si la subconsulta devuelve algún `NULL`, el resultado es vacío porque `x NOT IN (1, NULL)` nunca es verdadero. `NOT EXISTS` no tiene ese problema.",
        },
        {
          type: "p",
          text: "Otro error clásico: poner una condición sobre la tabla derecha de un `LEFT JOIN` en el `WHERE` (`WHERE p.estado = 'pagado'`) lo convierte silenciosamente en un `INNER JOIN`. Si quieres conservar los clientes sin pedidos pagados, la condición va en el `ON`.",
        },
        { type: "h2", text: "CTEs y CTEs recursivas" },
        {
          type: "p",
          text: "`WITH` permite nombrar subconsultas y reutilizarlas. Las CTEs recursivas recorren jerarquías o generan series. MySQL limita la profundidad con `cte_max_recursion_depth` (1000 por defecto) para cortar recursiones infinitas.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Generar los días de un mes para rellenar huecos en un reporte
WITH RECURSIVE dias AS (
  SELECT DATE('2026-11-01') AS dia
  UNION ALL
  SELECT dia + INTERVAL 1 DAY FROM dias WHERE dia < '2026-11-30'
)
SELECT d.dia, COALESCE(SUM(p.total), 0) AS ventas
FROM dias d
LEFT JOIN pedidos p
  ON p.creado_en >= d.dia AND p.creado_en < d.dia + INTERVAL 1 DAY
GROUP BY d.dia
ORDER BY d.dia;`,
        },
        { type: "h2", text: "Funciones de ventana" },
        {
          type: "p",
          text: "Las funciones de ventana calculan un valor por fila mirando un grupo de filas relacionadas, sin colapsarlas. Se definen con `OVER (PARTITION BY ... ORDER BY ... marco)`. MySQL 8 incluye `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE`, `LAG`, `LEAD`, `FIRST_VALUE`, `LAST_VALUE`, `NTH_VALUE`, `PERCENT_RANK`, `CUME_DIST` y todas las agregaciones con `OVER`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT cliente_id, id, total, creado_en,
       ROW_NUMBER() OVER w                                       AS n_compra,
       SUM(total)   OVER (PARTITION BY cliente_id ORDER BY creado_en
                          ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS gasto_acumulado,
       DATEDIFF(creado_en, LAG(creado_en) OVER w)                AS dias_desde_anterior
FROM pedidos
WINDOW w AS (PARTITION BY cliente_id ORDER BY creado_en);

-- Último pedido por cliente
SELECT * FROM (
  SELECT p.*, ROW_NUMBER() OVER (PARTITION BY cliente_id ORDER BY creado_en DESC) AS rn
  FROM pedidos p
) t
WHERE rn = 1;`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Con `ORDER BY` en la ventana y sin marco explícito, el marco por defecto es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, que incluye las filas empatadas en el orden. Si quieres un acumulado estrictamente fila a fila, escribe `ROWS BETWEEN ...`.",
        },
        {
          type: "p",
          text: "Las funciones de ventana se evalúan después de `WHERE`, `GROUP BY` y `HAVING`, pero antes de `ORDER BY` y `LIMIT`. Por eso no puedes filtrar por su resultado en el mismo nivel de la consulta: envuélvela en una tabla derivada o una CTE y filtra afuera, como en el ejemplo del último pedido por cliente.",
        },
        { type: "h2", text: "Joins laterales" },
        {
          type: "p",
          text: "Desde 8.0.14, una tabla derivada con `LATERAL` puede referenciar columnas de tablas anteriores del `FROM`. Es la forma natural de pedir los tres últimos pedidos de cada cliente aprovechando un índice `(cliente_id, creado_en)`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT c.nombre, ult.id, ult.total
FROM clientes c
JOIN LATERAL (
  SELECT id, total FROM pedidos p
  WHERE p.cliente_id = c.id
  ORDER BY creado_en DESC
  LIMIT 3
) AS ult ON TRUE;`,
        },
      ],
      keyTakeaways: [
        "MySQL usa nested loop con índice o hash join; indexa las columnas de unión.",
        "Para anti-joins prefiere `NOT EXISTS` o `LEFT JOIN ... IS NULL`; evita `NOT IN` con NULLs.",
        "Una condición sobre la tabla derecha de un LEFT JOIN va en el `ON`, no en el `WHERE`.",
        "Las funciones de ventana reemplazan los trucos con variables; cuidado con el marco por defecto.",
      ],
    },
    {
      slug: "mysql-transacciones-y-aislamiento",
      title: "Transacciones, MVCC y niveles de aislamiento en InnoDB",
      summary:
        "Autocommit, START TRANSACTION, savepoints, Repeatable Read por defecto, lecturas consistentes vs lecturas con bloqueo y cuándo usar Read Committed.",
      skillId: "mysql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "InnoDB es un motor ACID completo, pero su implementación del aislamiento tiene particularidades que sorprenden a quien viene de otros motores. Saber qué ve cada sentencia dentro de una transacción es indispensable para escribir lógica de negocio correcta bajo concurrencia.",
        },
        { type: "h2", text: "Autocommit y transacciones explícitas" },
        {
          type: "p",
          text: "Por defecto `autocommit = 1`: cada sentencia se confirma sola. Para agrupar varias operaciones usa `START TRANSACTION` (o `BEGIN`) y termina con `COMMIT` o `ROLLBACK`. Los `SAVEPOINT` permiten deshacer parcialmente.",
        },
        {
          type: "code",
          lang: "sql",
          code: `START TRANSACTION;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1 AND saldo >= 100;
-- La aplicación verifica ROW_COUNT() = 1 antes de seguir
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;
INSERT INTO movimientos (origen, destino, monto) VALUES (1, 2, 100);
COMMIT;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "En MySQL el DDL **no es transaccional**: `CREATE`, `ALTER` o `DROP TABLE` provocan un commit implícito de la transacción en curso. Aunque desde 8.0 cada sentencia DDL es atómica por sí misma, no puedes revertir una migración de varios pasos con un `ROLLBACK`.",
        },
        { type: "h2", text: "MVCC y lecturas consistentes" },
        {
          type: "p",
          text: "Un `SELECT` normal en InnoDB es una **lectura consistente**: no toma bloqueos y lee una foto (read view) de los datos reconstruida con el undo log. Por eso los lectores no bloquean a los escritores. Lo que cambia entre niveles de aislamiento es **cuándo** se toma esa foto.",
        },
        {
          type: "list",
          items: [
            "**REPEATABLE READ (por defecto en MySQL):** la foto se toma en la primera lectura de la transacción y se reutiliza hasta el final. Dos `SELECT` iguales devuelven lo mismo.",
            "**READ COMMITTED:** cada sentencia toma una foto nueva y ve lo confirmado hasta ese momento. Usa menos gap locks, lo que reduce bloqueos y deadlocks.",
            "**READ UNCOMMITTED:** puede ver cambios no confirmados (lecturas sucias). Casi nunca está justificado.",
            "**SERIALIZABLE:** convierte los `SELECT` simples en lecturas con bloqueo compartido. Correcto pero con mucha contención.",
          ],
        },
        { type: "h2", text: "Lecturas con bloqueo: la gran sorpresa" },
        {
          type: "p",
          text: "Las sentencias que modifican datos (`UPDATE`, `DELETE`, `INSERT ... SELECT`) y los `SELECT ... FOR UPDATE` o `FOR SHARE` hacen **lecturas actuales** (locking reads): leen la última versión confirmada, no la foto de la transacción, y bloquean lo que leen. En Repeatable Read esto significa que un `SELECT` y un `UPDATE` de la misma transacción pueden ver datos distintos.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Sesión A (REPEATABLE READ)
START TRANSACTION;
SELECT stock FROM productos WHERE id = 7;            -- 10 (foto)

-- Sesión B, mientras tanto:
-- UPDATE productos SET stock = 3 WHERE id = 7; COMMIT;

SELECT stock FROM productos WHERE id = 7;            -- sigue viendo 10
SELECT stock FROM productos WHERE id = 7 FOR UPDATE; -- 3: lectura actual con bloqueo
UPDATE productos SET stock = stock - 1 WHERE id = 7; -- parte de 3, queda en 2
COMMIT;`,
        },
        {
          type: "p",
          text: "La lección práctica: si vas a decidir algo en función de un valor y luego escribirlo, **lee con `FOR UPDATE`** o haz la verificación dentro del propio `UPDATE` (`WHERE stock >= 1`) y comprueba las filas afectadas. Leer con un `SELECT` normal y escribir después es la receta del lost update.",
        },
        { type: "h2", text: "¿Repeatable Read o Read Committed?" },
        {
          type: "p",
          text: "Muchas empresas con mucha concurrencia de escritura configuran `transaction_isolation = 'READ-COMMITTED'`: elimina la mayoría de los gap locks, reduce deadlocks y hace que el comportamiento se parezca al de PostgreSQL. Requiere `binlog_format = ROW`, que es el valor por defecto en 8.4. Si te quedas en Repeatable Read, entiende que InnoDB usa next-key locks para evitar filas fantasma en lecturas con bloqueo.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT @@transaction_isolation;
SET SESSION transaction_isolation = 'READ-COMMITTED';
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;   -- solo para la próxima transacción`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Transacciones largas hacen crecer el undo log porque el purge no puede limpiar versiones que una read view vieja aún necesita. Vigila `information_schema.innodb_trx` y la métrica History list length en `SHOW ENGINE INNODB STATUS`.",
        },
      ],
      keyTakeaways: [
        "Repeatable Read es el nivel por defecto de InnoDB; la foto se toma en la primera lectura.",
        "Los `SELECT` normales no bloquean; `UPDATE`, `DELETE` y `FOR UPDATE` leen la versión actual y bloquean.",
        "El DDL hace commit implícito: no se puede revertir una migración de varios pasos.",
        "Read Committed reduce gap locks y deadlocks; es una elección común en sistemas de alta concurrencia.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "mysql-bloqueos-y-deadlocks",
      title: "Bloqueos en InnoDB y diagnóstico de deadlocks",
      summary:
        "Record locks, gap locks, next-key locks e intención; por qué un índice faltante bloquea toda la tabla y cómo leer y prevenir deadlocks en MySQL.",
      skillId: "mysql",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "InnoDB bloquea a nivel de fila, pero lo que realmente bloquea son **entradas de índice**, no filas abstractas. Esa diferencia explica casi todos los misterios de bloqueos en MySQL: por qué un `UPDATE` sin índice congela la tabla entera o por qué dos inserciones distintas se bloquean mutuamente.",
        },
        { type: "h2", text: "Tipos de bloqueo" },
        {
          type: "list",
          items: [
            "**Shared (S) y exclusive (X):** S permite que otros también lean con S; X es exclusivo.",
            "**Bloqueos de intención (IS, IX):** a nivel de tabla, indican que la transacción tomará bloqueos de fila. Permiten que un `LOCK TABLES` o un DDL sepan rápidamente si hay conflicto.",
            "**Record lock:** bloquea una entrada concreta del índice.",
            "**Gap lock:** bloquea el hueco entre dos entradas del índice para impedir inserciones allí. Solo existe para prevenir filas fantasma.",
            "**Next-key lock:** record lock más el gap anterior. Es el bloqueo por defecto de las lecturas con bloqueo en Repeatable Read.",
            "**Insert intention lock:** un gap lock especial que toman los `INSERT`; varios pueden convivir si insertan en posiciones distintas del mismo hueco.",
          ],
        },
        { type: "h2", text: "Sin índice, bloqueas todo" },
        {
          type: "p",
          text: "Un `UPDATE ... WHERE email = ?` sin índice en `email` obliga a InnoDB a recorrer el índice clustered completo y, en Repeatable Read, deja bloqueada **cada fila examinada** y los huecos entre ellas hasta el commit. En la práctica, es un bloqueo de tabla. El mismo `UPDATE` con un índice en `email` bloquea solo la entrada afectada.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- ¿Qué bloqueos existen ahora y quién espera a quién?
SELECT engine_transaction_id, object_name, index_name, lock_type, lock_mode, lock_status, lock_data
FROM performance_schema.data_locks;

SELECT * FROM sys.innodb_lock_waits\\G

-- Transacciones abiertas y su antigüedad
SELECT trx_id, trx_state, trx_started, trx_rows_locked, trx_query
FROM information_schema.innodb_trx
ORDER BY trx_started;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`innodb_lock_wait_timeout` (50 s por defecto) solo aborta la sentencia que espera, no la transacción completa. Tu aplicación debe hacer `ROLLBACK` explícito o activar `innodb_rollback_on_timeout`; si no, podría confirmar una transacción a medias.",
        },
        { type: "h2", text: "Gap locks en acción" },
        {
          type: "code",
          lang: "sql",
          code: `-- Repeatable Read; índice en pedidos(cliente_id); existen cliente_id 10 y 20
-- Sesión A
START TRANSACTION;
SELECT * FROM pedidos WHERE cliente_id BETWEEN 12 AND 18 FOR UPDATE;  -- 0 filas

-- Sesión B: queda bloqueada, el hueco (10, 20) está protegido
INSERT INTO pedidos (cliente_id, estado, total, creado_en) VALUES (15, 'nuevo', 10, NOW());`,
          caption: "Aunque A no encontró filas, el gap lock impide insertar en el rango para evitar fantasmas.",
        },
        { type: "h2", text: "Deadlocks" },
        {
          type: "p",
          text: "InnoDB detecta deadlocks inmediatamente con su grafo de esperas y hace rollback de la transacción que considera más barata, devolviendo el error 1213 (`ER_LOCK_DEADLOCK`). Un deadlock no es una catástrofe sino un evento esperable en sistemas concurrentes: tu código debe **reintentar la transacción completa**. Lo que sí debes hacer es investigar los que se repiten.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SHOW ENGINE INNODB STATUS;   -- sección LATEST DETECTED DEADLOCK

-- Registrar todos los deadlocks en el error log, no solo el último
SET PERSIST innodb_print_all_deadlocks = ON;`,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "**Accede a las filas en un orden consistente**, por ejemplo ordenando por PK los ids que vas a actualizar.",
            "**Mantén las transacciones cortas** y sin interacción con servicios externos.",
            "**Indexa las columnas de los `WHERE`** en `UPDATE` y `DELETE` para bloquear menos filas.",
            "**Considera Read Committed**, que elimina la mayoría de los gap locks.",
            "**Evita patrones leer y luego insertar** como `SELECT ... FOR UPDATE` seguido de `INSERT` en el mismo hueco: dos sesiones toman el gap lock y ambas esperan la insert intention de la otra. Usa `INSERT ... ON DUPLICATE KEY UPDATE`.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Upsert atómico en lugar de comprobar y luego insertar
INSERT INTO inventario (producto_id, almacen_id, stock)
VALUES (7, 2, 5) AS nuevo
ON DUPLICATE KEY UPDATE stock = inventario.stock + nuevo.stock;`,
        },
        { type: "h2", text: "Metadata locks y DDL en línea" },
        {
          type: "p",
          text: "Cualquier sentencia sobre una tabla toma un **metadata lock** (MDL) compartido hasta el fin de su transacción. Un `ALTER TABLE` necesita uno exclusivo, aunque sea breve; si una transacción larga tiene la tabla abierta, el ALTER espera, y todas las consultas nuevas se encolan detrás de él. Usa `lock_wait_timeout` bajo en migraciones y aprovecha `ALGORITHM=INSTANT` o `INPLACE` con `LOCK=NONE` cuando sea posible, o herramientas como gh-ost y pt-online-schema-change.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Agregar una columna con `ALTER TABLE t ADD COLUMN c INT, ALGORITHM=INSTANT` solo modifica metadatos y termina en milisegundos incluso en tablas enormes. Si MySQL no puede hacerlo de forma instantánea, falla en lugar de copiar la tabla sin avisarte.",
        },
      ],
      keyTakeaways: [
        "InnoDB bloquea entradas de índice; un WHERE sin índice bloquea casi toda la tabla.",
        "Los gap y next-key locks evitan fantasmas en Repeatable Read y causan bloqueos inesperados.",
        "Ante un deadlock (error 1213) reintenta la transacción; investiga los recurrentes.",
        "Orden consistente, transacciones cortas, índices y upserts atómicos previenen deadlocks.",
        "Los metadata locks pueden encolar todo detrás de un ALTER; usa DDL instantáneo y timeouts.",
      ],
    },
    {
      slug: "mysql-replicacion-y-gtid",
      title: "Replicación, GTID y alta disponibilidad",
      summary:
        "Binary log, replicación asíncrona y semisíncrona, GTID, réplicas multihilo, Group Replication e InnoDB Cluster en MySQL 8.4.",
      skillId: "mysql",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "La replicación es la base de casi toda arquitectura MySQL en producción: réplicas de lectura para escalar, copias para backups sin afectar al primario y servidores de reserva para sobrevivir a una caída. MySQL 8.4 además completó el cambio de terminología: se habla de **source** y **replica**, y los comandos antiguos con master y slave fueron eliminados.",
        },
        { type: "h2", text: "Cómo funciona" },
        {
          type: "list",
          ordered: true,
          items: [
            "El source escribe cada transacción confirmada en el **binary log**. En 8.4 el formato por defecto y recomendado es `ROW`: registra las filas cambiadas, no las sentencias.",
            "En la réplica, el hilo **receiver** (I/O) se conecta al source y copia los eventos al **relay log** local.",
            "Los hilos **applier** (SQL) ejecutan el relay log. Desde 8.0.27 la réplica es multihilo por defecto (`replica_parallel_workers = 4`) y aplica en paralelo transacciones independientes según el writeset.",
          ],
        },
        { type: "h2", text: "GTID: identidad global de transacciones" },
        {
          type: "p",
          text: "Sin GTID, una réplica recuerda su posición como archivo y offset del binlog del source, algo frágil al cambiar de source. Con **GTID** cada transacción recibe un identificador `server_uuid:número` único en toda la topología. La réplica sabe exactamente qué transacciones aplicó y, con `SOURCE_AUTO_POSITION = 1`, cualquier servidor puede pasar a replicar de otro sin cálculos manuales. En 8.4, GTID es imprescindible para operar bien.",
        },
        {
          type: "code",
          lang: "text",
          code: `# my.cnf en todos los servidores
[mysqld]
server_id                = 11          # único por servidor
gtid_mode                = ON
enforce_gtid_consistency = ON
log_bin                  = binlog
binlog_expire_logs_seconds = 604800    # 7 días
read_only                = ON          # en réplicas
super_read_only          = ON          # protege incluso de usuarios con privilegios`,
        },
        {
          type: "code",
          lang: "sql",
          code: `-- En el source: usuario de replicación con privilegio mínimo
CREATE USER 'replicador'@'10.0.%' IDENTIFIED BY 'secreto-largo' REQUIRE SSL;
GRANT REPLICATION SLAVE ON *.* TO 'replicador'@'10.0.%';

-- En la réplica
CHANGE REPLICATION SOURCE TO
  SOURCE_HOST = 'db-primario.interno',
  SOURCE_USER = 'replicador',
  SOURCE_PASSWORD = 'secreto-largo',
  SOURCE_SSL = 1,
  SOURCE_AUTO_POSITION = 1;
START REPLICA;
SHOW REPLICA STATUS\\G   -- Replica_IO_Running, Replica_SQL_Running, Seconds_Behind_Source`,
        },
        {
          type: "callout",
          tone: "info",
          text: "El privilegio sigue llamándose `REPLICATION SLAVE` por compatibilidad, aunque los comandos ya usen `REPLICA` y `SOURCE`.",
        },
        { type: "h2", text: "Asíncrona vs semisíncrona" },
        {
          type: "p",
          text: "Por defecto la replicación es **asíncrona**: el source confirma sin esperar a nadie. Si cae justo después, las últimas transacciones pueden no haber llegado a ninguna réplica. La replicación **semisíncrona** hace que el source espere a que al menos una réplica confirme haber recibido (no aplicado) el evento antes de responder al cliente. Con `rpl_semi_sync_source_wait_point = AFTER_SYNC` (por defecto) no hay lecturas fantasma tras un failover. El costo es una latencia de red por commit.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El retraso de replicación es real. Si tu aplicación escribe en el source y lee inmediatamente de una réplica, puede no ver su propio cambio. Envía al source las lecturas que deben ver escrituras recientes, o espera explícitamente con `WAIT_FOR_EXECUTED_GTID_SET`.",
        },
        { type: "h2", text: "Group Replication e InnoDB Cluster" },
        {
          type: "p",
          text: "**Group Replication** convierte un grupo de servidores (típicamente 3 o 5) en un sistema con consenso basado en Paxos: una transacción solo se confirma si la mayoría la certifica. En modo single-primary, si el primario cae, el grupo elige otro automáticamente sin perder transacciones confirmadas. **InnoDB Cluster** empaqueta Group Replication, **MySQL Shell** para administrarlo y **MySQL Router** para enrutar conexiones al primario actual. **InnoDB ClusterSet** replica un cluster entero a otra región para recuperación ante desastres.",
        },
        {
          type: "code",
          lang: "javascript",
          code: `// MySQL Shell (mysqlsh) en modo JavaScript
dba.configureInstance('admin@db1:3306');
const cluster = dba.createCluster('produccion');
cluster.addInstance('admin@db2:3306', { recoveryMethod: 'clone' });
cluster.addInstance('admin@db3:3306', { recoveryMethod: 'clone' });
cluster.status();`,
        },
        {
          type: "p",
          text: "El **clone plugin** usado arriba copia físicamente un servidor a otro a través de la red, ideal para crear réplicas nuevas sin restaurar backups a mano. Antes de añadir un miembro, verifica que todas las tablas tengan clave primaria: Group Replication la exige para certificar conflictos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Monitoriza `Seconds_Behind_Source`, pero no confíes solo en él: puede marcar 0 si el receiver está detenido. Revisa también que ambos hilos estén en `Yes` y compara `gtid_executed` entre servidores.",
        },
      ],
      keyTakeaways: [
        "La replicación usa binlog en el source, relay log y appliers multihilo en la réplica.",
        "Activa GTID con `SOURCE_AUTO_POSITION = 1` para failovers sin calcular posiciones.",
        "La semisíncrona reduce la pérdida de datos a cambio de latencia por commit.",
        "Ojo con leer de réplicas justo después de escribir: el retraso existe.",
        "InnoDB Cluster combina Group Replication, MySQL Shell y Router para failover automático.",
      ],
    },
    {
      slug: "mysql-ajuste-de-rendimiento",
      title: "Ajuste de rendimiento del servidor MySQL",
      summary:
        "Los parámetros que importan en MySQL 8.4: buffer pool, redo log, conexiones, tablas temporales, performance_schema y un método para tunear con datos.",
      skillId: "mysql",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El mejor tuning de servidor no compensa un índice faltante, así que empieza siempre por las consultas. Dicho esto, unos pocos parámetros bien configurados separan un MySQL que aguanta picos de uno que colapsa. MySQL 8.4 cambió varios valores por defecto pensando en hardware moderno; conviene conocerlos.",
        },
        { type: "h2", text: "Memoria" },
        {
          type: "list",
          items: [
            "**`innodb_buffer_pool_size`:** el más importante. En un servidor dedicado, del 50 % al 75 % de la RAM. Puede redimensionarse en caliente.",
            "**`innodb_buffer_pool_instances`:** divide el buffer pool para reducir contención de mutex en servidores con muchos núcleos.",
            "**Buffers por sesión (`sort_buffer_size`, `join_buffer_size`, `read_rnd_buffer_size`):** se asignan por conexión y por operación. Mantén los valores por defecto salvo evidencia; aumentarlos globalmente multiplica el consumo por cada conexión.",
            "**`tmp_table_size` y `max_heap_table_size`:** límite para tablas temporales internas en memoria antes de pasar a disco. Desde 8.0 el motor TempTable gestiona esas tablas con `temptable_max_ram`.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `[mysqld]
# Servidor dedicado con 64 GB de RAM y SSD NVMe
innodb_buffer_pool_size        = 44G
innodb_buffer_pool_instances   = 16
innodb_redo_log_capacity       = 8G
innodb_io_capacity             = 2000     # 10000 por defecto en 8.4; ajústalo a tu disco
innodb_io_capacity_max         = 4000
innodb_flush_method            = O_DIRECT # evita doble caché con el sistema operativo
max_connections                = 500
thread_cache_size              = 64
slow_query_log                 = ON
long_query_time                = 0.5`,
          caption: "Punto de partida razonable; valida cada cambio con métricas, no con intuición.",
        },
        {
          type: "callout",
          tone: "info",
          text: "En MySQL 8.4 `innodb_dedicated_server` calcula automáticamente buffer pool y capacidad de redo a partir de la memoria del servidor. Es una buena opción en máquinas o contenedores dedicados exclusivamente a MySQL.",
        },
        { type: "h2", text: "Escritura y redo log" },
        {
          type: "p",
          text: "Si el redo log es pequeño, InnoDB debe vaciar páginas sucias con urgencia cada vez que se llena (checkpoint agresivo), y verás caídas periódicas de rendimiento en cargas de escritura. `innodb_redo_log_capacity` debería alojar al menos una hora de escrituras en hora pico. Puedes medirlo comparando `Innodb_redo_log_current_lsn` en dos momentos.",
        },
        {
          type: "p",
          text: "`innodb_io_capacity` le dice a InnoDB cuántas operaciones de I/O por segundo puede usar para tareas en segundo plano como vaciar páginas y purge. Un valor muy bajo acumula páginas sucias; uno muy alto compite con las consultas. Ajústalo a lo que tu almacenamiento realmente sostiene.",
        },
        { type: "h2", text: "Conexiones e hilos" },
        {
          type: "p",
          text: "Cada conexión es un hilo. Muchas conexiones inactivas consumen memoria y muchas activas a la vez generan contención interna: el rendimiento suele caer cuando las consultas concurrentes superan varias veces el número de núcleos. Usa pools en la aplicación con tamaños moderados, un `thread_cache_size` suficiente para reutilizar hilos y, si tienes cientos de servicios, un proxy como ProxySQL que multiplexe conexiones.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SHOW GLOBAL STATUS LIKE 'Threads_%';        -- connected, running, created
SHOW GLOBAL STATUS LIKE 'Created_tmp_disk_tables';
SHOW GLOBAL STATUS LIKE 'Innodb_row_lock_time%';

-- Consultas que más tablas temporales en disco generan
SELECT digest_text, sum_created_tmp_disk_tables, count_star
FROM performance_schema.events_statements_summary_by_digest
WHERE sum_created_tmp_disk_tables > 0
ORDER BY sum_created_tmp_disk_tables DESC
LIMIT 5;`,
        },
        {
          type: "p",
          text: "Las tablas temporales internas aparecen en `GROUP BY`, `DISTINCT`, `UNION` y tablas derivadas materializadas. Si `Created_tmp_disk_tables` crece rápido respecto a `Created_tmp_tables`, muchas no caben en memoria. Antes de subir límites, busca qué consultas las generan: a menudo un índice adecuado evita por completo la tabla temporal.",
        },
        { type: "h2", text: "Un método de trabajo" },
        {
          type: "list",
          ordered: true,
          items: [
            "Mide primero: latencia por consulta, QPS, conexiones activas, aciertos del buffer pool, I/O y retraso de réplicas. Herramientas como Percona Monitoring and Management o exporters de Prometheus facilitan la vista histórica.",
            "Identifica el recurso saturado: CPU, I/O, memoria, bloqueos o red.",
            "Cambia **un parámetro a la vez** con `SET PERSIST`, que aplica en caliente y sobrevive reinicios.",
            "Compara con la línea base durante un período representativo.",
            "Documenta el cambio y el motivo; el siguiente ingeniero te lo agradecerá.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "La query cache fue eliminada en MySQL 8.0. Si un tutorial te recomienda `query_cache_size`, está desactualizado. El cacheo de resultados debe vivir en la aplicación o en una capa como Redis.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Antes de comprar más hardware revisa `sys.statements_with_full_table_scans` y `sys.schema_unused_indexes`: en muchos sistemas, un par de índices bien elegidos y otros tantos eliminados liberan más capacidad que duplicar la RAM.",
        },
      ],
      keyTakeaways: [
        "Optimiza consultas e índices antes de tocar parámetros del servidor.",
        "El buffer pool es el parámetro clave; los buffers por sesión se multiplican por conexión.",
        "Un redo log pequeño causa checkpoints agresivos; dimensiónalo para la hora pico.",
        "Cambia un parámetro a la vez con `SET PERSIST` y mide contra una línea base.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "mysql-backups-y-recuperacion",
      title: "Backups, restauración y recuperación a un punto en el tiempo",
      summary:
        "Backups lógicos con mysqldump y MySQL Shell, físicos con XtraBackup o MySQL Enterprise Backup, binlogs para PITR y cómo probar restauraciones.",
      skillId: "mysql",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Las réplicas no son backups: un `DELETE` sin `WHERE` se replica en milisegundos a todas ellas. Necesitas copias independientes, guardadas fuera del servidor, y la capacidad comprobada de restaurarlas a un instante concreto. En esta lección armas una estrategia completa.",
        },
        { type: "h2", text: "Backups lógicos" },
        {
          type: "p",
          text: "Un backup lógico exporta sentencias SQL o datos en texto. Es portable entre versiones y permite restaurar una sola tabla, pero restaurar bases grandes es lento porque hay que reconstruir índices.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Consistente sin bloquear tablas InnoDB, incluyendo rutinas, triggers y eventos
mysqldump --single-transaction --routines --triggers --events \\
  --source-data=2 --set-gtid-purged=ON \\
  -h db-replica -u backup -p tienda | zstd > tienda_2026-12-01.sql.zst

# MySQL Shell: dump y carga en paralelo, mucho más rápido en bases grandes
mysqlsh backup@db-replica -- util dump-instance /backups/2026-12-01 --threads=8
mysqlsh admin@db-nuevo -- util load-dump /backups/2026-12-01 --threads=8`,
        },
        {
          type: "callout",
          tone: "info",
          text: "`--single-transaction` abre una transacción Repeatable Read y lee una foto consistente sin bloquear escrituras, pero solo funciona con tablas InnoDB. Mientras dura el dump, evita DDL en las tablas que se están exportando.",
        },
        { type: "h2", text: "Backups físicos" },
        {
          type: "p",
          text: "Un backup físico copia los archivos de datos de InnoDB mientras el servidor sigue funcionando, junto con el redo generado durante la copia para dejarlos consistentes. Restaurar es copiar archivos, órdenes de magnitud más rápido que reimportar SQL. **Percona XtraBackup** es la herramienta libre más usada y soporta backups incrementales; **MySQL Enterprise Backup** es la opción comercial de Oracle. El **clone plugin** también sirve para copiar una instancia completa a otro servidor.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# Completo
xtrabackup --backup --target-dir=/backups/full --user=backup --password="$PASS"
# Incremental sobre el completo
xtrabackup --backup --target-dir=/backups/inc1 --incremental-basedir=/backups/full
# Preparar antes de restaurar
xtrabackup --prepare --apply-log-only --target-dir=/backups/full
xtrabackup --prepare --target-dir=/backups/full --incremental-dir=/backups/inc1`,
        },
        { type: "h2", text: "Binlogs y recuperación a un punto en el tiempo" },
        {
          type: "p",
          text: "El backup te devuelve al momento en que se tomó. Para llegar a un instante posterior, por ejemplo justo antes de un borrado accidental a las 14:32, reproduces los **binary logs** desde la posición o el GTID del backup hasta ese momento. Por eso debes copiar continuamente los binlogs a un almacenamiento externo y conservarlos al menos tanto tiempo como tu backup más antiguo útil.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# 1) Restaura el último backup completo en un servidor nuevo
# 2) Busca el GTID del DELETE desastroso
mysqlbinlog --base64-output=decode-rows -vv binlog.000412 | grep -n -B5 "DELETE FROM pedidos"
# 3) Aplica los binlogs excluyendo esa transacción
mysqlbinlog --exclude-gtids='3e11fa47-71ca-11e1-9e33-c80aa9429562:12345' \\
  binlog.000411 binlog.000412 | mysql -u admin -p`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si `binlog_expire_logs_seconds` borra binlogs que no copiaste, pierdes la capacidad de PITR para ese período. Monitoriza el proceso de archivado igual que monitorizas los backups.",
        },
        { type: "h2", text: "Una estrategia completa" },
        {
          type: "list",
          items: [
            "**Define RPO y RTO** con el negocio: cuántos datos puedes perder y cuánto tiempo puedes estar caído.",
            "**Toma los backups desde una réplica** para no cargar al source, verificando antes que no tenga retraso.",
            "**Físicos para restaurar rápido, lógicos para granularidad:** muchos equipos combinan un físico diario, incrementales y dumps lógicos semanales.",
            "**Cifra y guarda fuera del servidor**, en otra cuenta o región, con retención inmutable contra ransomware.",
            "**Usa un usuario dedicado** con privilegios mínimos: `SELECT`, `RELOAD`, `LOCK TABLES`, `PROCESS`, `REPLICATION CLIENT`, `BACKUP_ADMIN` según la herramienta.",
            "**Prueba restauraciones** automáticamente, al menos semanalmente, y mide cuánto tardan.",
          ],
        },
        {
          type: "p",
          text: "Un ejercicio útil de equipo es el simulacro: alguien borra datos en un entorno de staging y el responsable de guardia debe recuperarlos a un instante concreto siguiendo el runbook. Lo que falle en el simulacro habría fallado en el incidente real, solo que con clientes esperando.",
        },
        {
          type: "p",
          text: "Documenta el procedimiento en un runbook con los comandos exactos, las rutas de los backups y las credenciales necesarias guardadas en el gestor de secretos. En plena emergencia nadie debería estar leyendo la documentación de `mysqlbinlog` por primera vez.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Un delayed replica (`SOURCE_DELAY = 3600`) va una hora por detrás del source. Ante un error humano, puedes detenerla antes de que aplique el desastre y recuperar los datos en minutos en lugar de horas.",
        },
      ],
      keyTakeaways: [
        "Las réplicas no son backups: los errores humanos se replican al instante.",
        "Lógicos (mysqldump, MySQL Shell) para portabilidad; físicos (XtraBackup) para restaurar rápido.",
        "PITR requiere backup más binlogs archivados continuamente.",
        "Cifra, guarda fuera del servidor y prueba restauraciones de forma automática.",
      ],
    },
    {
      slug: "mysql-usuarios-privilegios-y-seguridad",
      title: "Usuarios, privilegios y seguridad en MySQL",
      summary:
        "Cuentas user@host, roles, mínimo privilegio, caching_sha2_password, TLS obligatorio, inyección SQL y hardening de MySQL 8.4 en producción.",
      skillId: "mysql",
      level: "avanzado",
      minutes: 20,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Una base de datos accesible desde internet con un usuario `root` y contraseña débil es encontrada por bots en cuestión de minutos. La seguridad de MySQL descansa en tres pilares: quién puede conectarse y desde dónde, qué puede hacer cada cuenta y cómo viajan y se guardan los datos.",
        },
        { type: "h2", text: "Cuentas: usuario y host" },
        {
          type: "p",
          text: "En MySQL una cuenta es el par `'usuario'@'host'`. `'api'@'10.0.%'` y `'api'@'%'` son cuentas distintas, con contraseñas y privilegios independientes. Restringir el host es una primera barrera: la cuenta de la aplicación solo debería aceptar conexiones desde la red de la aplicación.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE USER 'api_tienda'@'10.0.%'
  IDENTIFIED BY 'genera-esto-en-un-gestor-de-secretos'
  REQUIRE SSL
  WITH MAX_USER_CONNECTIONS 100
  PASSWORD EXPIRE INTERVAL 180 DAY
  FAILED_LOGIN_ATTEMPTS 5 PASSWORD_LOCK_TIME 1;

GRANT SELECT, INSERT, UPDATE, DELETE ON tienda.* TO 'api_tienda'@'10.0.%';

SHOW GRANTS FOR 'api_tienda'@'10.0.%';`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Nunca uses `GRANT ALL ON *.*` para una aplicación. Con privilegios como `FILE`, `SUPER` o `SYSTEM_VARIABLES_ADMIN`, una inyección SQL deja de ser una fuga de datos para convertirse en el control del servidor.",
        },
        { type: "h2", text: "Mínimo privilegio y roles" },
        {
          type: "p",
          text: "Desde MySQL 8.0 existen **roles**: conjuntos de privilegios con nombre que se asignan a cuentas. Define roles por función y asígnalos; así auditar y revocar es sencillo. Recuerda que los roles asignados deben activarse, ya sea con `SET DEFAULT ROLE` o con `activate_all_roles_on_login`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE ROLE 'tienda_lectura', 'tienda_escritura', 'tienda_migraciones';
GRANT SELECT ON tienda.* TO 'tienda_lectura';
GRANT INSERT, UPDATE, DELETE ON tienda.* TO 'tienda_escritura';
GRANT CREATE, ALTER, DROP, INDEX, REFERENCES ON tienda.* TO 'tienda_migraciones';

CREATE USER 'reportes'@'10.0.8.%' IDENTIFIED BY '...' REQUIRE SSL;
GRANT 'tienda_lectura' TO 'reportes'@'10.0.8.%';
SET DEFAULT ROLE 'tienda_lectura' TO 'reportes'@'10.0.8.%';

-- Privilegio a nivel de columna: ocultar datos sensibles
GRANT SELECT (id, nombre, ciudad) ON tienda.clientes TO 'soporte'@'10.0.9.%';`,
        },
        {
          type: "p",
          text: "Separa la cuenta que ejecuta migraciones de la que usa la aplicación en tiempo de ejecución. Si la API no necesita `DROP` ni `ALTER`, no debe tenerlos. Revisa periódicamente con `SELECT user, host FROM mysql.user` que no queden cuentas anónimas, de prueba o con host `%` innecesario.",
        },
        { type: "h2", text: "Autenticación y cifrado" },
        {
          type: "list",
          items: [
            "**`caching_sha2_password`:** el plugin de autenticación por defecto. En MySQL 8.4 `mysql_native_password` viene desactivado y está en camino de desaparecer; migra las cuentas antiguas.",
            "**TLS:** MySQL genera certificados al instalarse. Exige cifrado con `REQUIRE SSL` por cuenta o `require_secure_transport = ON` globalmente, y configura los clientes para verificar el certificado del servidor (`ssl-mode=VERIFY_IDENTITY`).",
            "**Cifrado en reposo:** InnoDB soporta cifrado de tablespaces, redo, undo y binlogs con un keyring (`ENCRYPTION='Y'`).",
            "**Validación de contraseñas:** el componente `validate_password` impone longitud y complejidad.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `[mysqld]
bind-address              = 10.0.1.15     # solo la interfaz interna
require_secure_transport  = ON
local_infile              = OFF           # evita LOAD DATA LOCAL desde clientes
skip_name_resolve         = ON            # sin DNS inverso; usa IPs en los hosts
secure_file_priv          = /var/lib/mysql-files
binlog_encryption         = ON`,
        },
        {
          type: "p",
          text: "Mantén MySQL actualizado dentro de la rama LTS: las versiones menores de 8.4 corrigen vulnerabilidades y no cambian comportamiento de forma disruptiva. Y elimina lo que no uses: la base `test`, cuentas anónimas heredadas de instalaciones antiguas y plugins innecesarios amplían la superficie de ataque sin aportar nada.",
        },
        { type: "h2", text: "Inyección SQL y la aplicación" },
        {
          type: "p",
          text: "Ningún privilegio te protege si concatenas entrada del usuario en SQL. Usa siempre **consultas parametrizadas** del driver; los placeholders `?` envían los valores separados del texto SQL. Cuidado especial con identificadores dinámicos como nombres de columnas para ordenar: no se pueden parametrizar, así que valídalos contra una lista blanca.",
        },
        {
          type: "code",
          lang: "python",
          code: `ORDEN_PERMITIDO = {"creado_en", "total"}

def buscar_pedidos(cur, cliente_id: int, orden: str):
    if orden not in ORDEN_PERMITIDO:
        raise ValueError("orden no permitido")
    cur.execute(
        f"SELECT id, total FROM pedidos WHERE cliente_id = %s ORDER BY {orden} DESC LIMIT 50",
        (cliente_id,),
    )
    return cur.fetchall()`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Activa auditoría para cuentas privilegiadas (MySQL Enterprise Audit o el plugin de auditoría de Percona) y alerta sobre inicios de sesión fallidos. Rota credenciales con un gestor de secretos y, en la nube, prefiere autenticación con IAM cuando el proveedor la ofrezca.",
        },
      ],
      keyTakeaways: [
        "Una cuenta es usuario más host: restringe el host a la red de la aplicación.",
        "Aplica mínimo privilegio con roles y separa la cuenta de migraciones de la de la app.",
        "Usa `caching_sha2_password`, exige TLS y desactiva `local_infile`.",
        "Las consultas parametrizadas y listas blancas para identificadores evitan la inyección SQL.",
      ],
    },
  ],
};

export default track;
