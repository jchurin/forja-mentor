import type { Track } from "../types";

const track: Track = {
  slug: "postgresql",
  title: "PostgreSQL 17 de cero a producción",
  description:
    "Domina PostgreSQL 17 por dentro y por fuera: tipos avanzados, índices, planes de ejecución, MVCC, concurrencia, replicación y seguridad para operar bases de datos reales con confianza.",
  kind: "tecnologia",
  icon: "🐘",
  skillIds: ["postgresql"],
  lessons: [
    // ───────────────────────── Fundamentos ─────────────────────────
    {
      slug: "postgresql-arquitectura-procesos-y-wal",
      title: "Arquitectura de PostgreSQL: procesos, memoria y WAL",
      summary:
        "Cómo funciona PostgreSQL por dentro: el modelo de un proceso por conexión, shared buffers, el WAL y los checkpoints que garantizan durabilidad.",
      skillId: "postgresql",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Antes de crear tu primera tabla vale la pena entender qué está corriendo en el servidor. Casi todas las decisiones de operación de PostgreSQL —cuántas conexiones permitir, cuánta memoria asignar, por qué necesitas un pooler o por qué un disco lento arruina las escrituras— se explican con un puñado de piezas de su arquitectura. En esta lección construyes ese modelo mental.",
        },
        { type: "h2", text: "Un proceso por conexión" },
        {
          type: "p",
          text: "PostgreSQL usa una arquitectura **multiproceso**, no multihilo. Al arrancar, el proceso principal (`postmaster`) escucha en el puerto 5432. Cada vez que un cliente se conecta, el postmaster hace `fork()` y crea un **backend** dedicado a esa sesión. Ese backend parsea, planifica y ejecuta todas las consultas del cliente hasta que se desconecta.",
        },
        {
          type: "p",
          text: "Este diseño da aislamiento (si un backend falla, el postmaster reinicia el resto de forma controlada), pero tiene un costo: cada conexión consume varios megabytes de memoria y crear un proceso es caro. Por eso miles de conexiones directas son una mala idea y en producción casi siempre se usa un **pooler** como PgBouncer.",
        },
        {
          type: "list",
          items: [
            "**checkpointer:** escribe periódicamente las páginas modificadas a disco y marca un punto de recuperación.",
            "**background writer:** adelanta la escritura de páginas sucias para que los backends no tengan que hacerlo.",
            "**walwriter:** vuelca el buffer del WAL a disco.",
            "**autovacuum launcher y workers:** limpian versiones muertas de filas y actualizan estadísticas.",
            "**walsender / walreceiver:** envían y reciben WAL en la replicación.",
            "**WAL summarizer (nuevo en 17):** resume el WAL para habilitar los respaldos incrementales de `pg_basebackup`.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- ¿Qué procesos y sesiones hay ahora mismo?
SELECT pid, backend_type, usename, state, wait_event_type, wait_event,
       now() - query_start AS duracion, left(query, 60) AS consulta
FROM pg_stat_activity
ORDER BY backend_type, query_start;`,
          caption: "`pg_stat_activity` muestra tanto los backends de clientes como los procesos auxiliares.",
        },
        { type: "h2", text: "Memoria compartida y memoria por sesión" },
        {
          type: "p",
          text: "Los datos viven en disco en **páginas de 8 KB**. Para leer una fila, PostgreSQL carga su página en **shared buffers**, una caché compartida por todos los backends. Además se apoya fuertemente en la caché de páginas del sistema operativo, por eso no se recomienda asignar toda la RAM a shared buffers: un punto de partida común es alrededor del 25 % de la memoria.",
        },
        {
          type: "p",
          text: "Cada backend tiene además memoria privada. La más importante es `work_mem`, usada por cada operación de ordenamiento o hash de una consulta. Ojo: no es un límite por conexión, sino por **nodo del plan**. Una consulta compleja con cinco hashes en paralelo puede usar varias veces `work_mem`, multiplicado por el número de conexiones activas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Subir `work_mem` a 1 GB de forma global es una receta para que el servidor se quede sin memoria. Ajústalo por sesión o por rol (`ALTER ROLE reportes SET work_mem = '256MB'`) para cargas analíticas puntuales.",
        },
        { type: "h2", text: "WAL: la clave de la durabilidad" },
        {
          type: "p",
          text: "El **Write-Ahead Log** es un registro secuencial de todos los cambios. La regla es simple: antes de que una página modificada llegue al archivo de datos, el registro WAL que describe ese cambio debe estar en disco. Cuando haces `COMMIT`, PostgreSQL solo necesita forzar (`fsync`) el WAL, que es escritura secuencial y rápida; las páginas de datos se escriben después, con calma.",
        },
        {
          type: "p",
          text: "Si el servidor se cae, al reiniciar se reproduce el WAL desde el último **checkpoint** y la base queda consistente. Ese mismo WAL es la materia prima de la replicación en streaming, de la recuperación a un punto en el tiempo (PITR) y de la decodificación lógica.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SHOW wal_level;            -- replica por defecto; logical para replicación lógica
SHOW synchronous_commit;   -- on: el COMMIT espera el fsync del WAL
SHOW max_wal_size;         -- tamaño de WAL que dispara un checkpoint
SELECT pg_current_wal_lsn(); -- posición actual en el WAL`,
        },
        { type: "h2", text: "Checkpoints y su impacto" },
        {
          type: "p",
          text: "Un checkpoint escribe todas las páginas sucias y permite reciclar segmentos de WAL antiguos. Si ocurren muy seguido, generan picos de I/O y además, después de cada checkpoint, la primera modificación de cada página escribe la página completa en el WAL (**full page writes**), inflando su volumen. Por eso en servidores con muchas escrituras se sube `max_wal_size` y se ajusta `checkpoint_timeout`, y se vigila `pg_stat_checkpointer` (vista nueva desde PostgreSQL 17) para detectar checkpoints forzados por tamaño.",
        },
        {
          type: "callout",
          tone: "info",
          text: "`synchronous_commit = off` puede acelerar escrituras masivas no críticas: el COMMIT no espera el disco y, ante una caída, puedes perder las últimas transacciones confirmadas, pero nunca corromper la base.",
        },
      ],
      keyTakeaways: [
        "PostgreSQL crea un proceso backend por conexión; por eso las conexiones son caras y se usa un pooler.",
        "Shared buffers es la caché compartida; `work_mem` es por operación del plan, no por conexión.",
        "El WAL se escribe antes que los datos y permite recuperación, replicación y PITR.",
        "Los checkpoints frecuentes generan picos de I/O y más WAL; ajusta `max_wal_size` y vigílalos.",
      ],
    },
    {
      slug: "postgresql-tipos-de-datos-jsonb-arrays-rangos",
      title: "Tipos de datos: numéricos, texto, fechas, JSONB, arrays y rangos",
      summary:
        "Elige bien tus tipos en PostgreSQL: numeric vs double, text, timestamptz, identity, UUID, JSONB, arrays y rangos con ejemplos reales.",
      skillId: "postgresql",
      level: "principiante",
      minutes: 18,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "Uno de los grandes atractivos de PostgreSQL es su sistema de tipos. Elegir el tipo correcto no es un detalle estético: determina qué validaciones obtienes gratis, cuánto ocupa cada fila, qué índices puedes usar y qué errores te ahorras. Repasemos los tipos que usarás a diario y los que hacen único a PostgreSQL.",
        },
        { type: "h2", text: "Números, texto y fechas" },
        {
          type: "list",
          items: [
            "**`integer` y `bigint`:** enteros de 4 y 8 bytes. Para claves primarias usa `bigint`; quedarse sin ids de 32 bits en producción es un incidente clásico.",
            "**`numeric(p, s)`:** decimal exacto. Úsalo para dinero y cualquier cosa que deba sumar al centavo. `real` y `double precision` son de punto flotante y acumulan errores de redondeo.",
            "**`text`:** cadenas sin límite práctico. En PostgreSQL `varchar(n)` no es más rápido que `text`; usa `varchar(n)` o un `CHECK` solo cuando el límite sea una regla de negocio.",
            "**`timestamptz`:** instante absoluto. Internamente se guarda en UTC y se muestra en la zona horaria de la sesión. `timestamp` sin zona es casi siempre un error para eventos reales.",
            "**`uuid`:** identificadores de 16 bytes. PostgreSQL 17 genera v4 con `gen_random_uuid()`; si quieres UUID ordenables por tiempo (v7) puedes generarlos en la aplicación.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE pedidos (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  publico_id  uuid NOT NULL DEFAULT gen_random_uuid(),
  total       numeric(12, 2) NOT NULL,
  moneda      char(3) NOT NULL DEFAULT 'USD',
  creado_en   timestamptz NOT NULL DEFAULT now()
);`,
          caption: "`GENERATED ALWAYS AS IDENTITY` es el estándar SQL y reemplaza a `serial`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefiere `GENERATED ... AS IDENTITY` sobre `serial`: los permisos de la secuencia van ligados a la tabla y `ALWAYS` impide que alguien inserte ids a mano por accidente.",
        },
        { type: "h2", text: "JSONB: documentos dentro de una base relacional" },
        {
          type: "p",
          text: "`jsonb` guarda JSON en un formato binario ya parseado: elimina espacios, ordena claves y descarta duplicados. Es más lento de insertar que `json` (que guarda el texto tal cual), pero mucho más rápido de consultar y, sobre todo, **indexable** con GIN. En la práctica casi siempre quieres `jsonb`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE productos (
  id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre    text NOT NULL,
  atributos jsonb NOT NULL DEFAULT '{}'
);

INSERT INTO productos (nombre, atributos)
VALUES ('Laptop', '{"marca": "Acme", "ram_gb": 16, "tags": ["oferta", "nuevo"]}');

SELECT nombre,
       atributos->>'marca'            AS marca,      -- ->> devuelve text
       (atributos->>'ram_gb')::int    AS ram,
       atributos->'tags'->0           AS primer_tag  -- -> devuelve jsonb
FROM productos
WHERE atributos @> '{"marca": "Acme"}'               -- contención: usa índice GIN
  AND atributos ? 'ram_gb';                          -- ¿existe la clave?

-- SQL/JSON path y JSON_TABLE (nuevo en PostgreSQL 17)
SELECT * FROM productos p,
  JSON_TABLE(p.atributos, '$.tags[*]' COLUMNS (tag text PATH '$')) AS t;`,
        },
        {
          type: "p",
          text: "JSONB es ideal para atributos variables o datos de integraciones externas. No lo uses para esquivar el diseño: si una propiedad se filtra, se une o necesita integridad referencial, merece su propia columna.",
        },
        { type: "h2", text: "Arrays y rangos" },
        {
          type: "p",
          text: "Cualquier tipo puede ser un **array**: `text[]`, `int[]`. Son útiles para listas pequeñas que siempre se leen juntas, como etiquetas. Los operadores `@>` (contiene), `&&` (se solapa) y `= ANY(...)` hacen consultas expresivas, y un índice GIN las acelera.",
        },
        {
          type: "p",
          text: "Los **rangos** (`int4range`, `numrange`, `tstzrange`, `daterange`) representan un intervalo con límites inclusivos o exclusivos. Brillan en reservas, precios por vigencia o turnos. Combinados con una restricción de exclusión y un índice GiST, PostgreSQL garantiza que no haya solapamientos sin una sola línea de código de aplicación. Desde la versión 14 existen además los **multirangos**.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE articulos (id bigint PRIMARY KEY, tags text[] NOT NULL DEFAULT '{}');
SELECT id FROM articulos WHERE tags @> ARRAY['postgres'];
SELECT id FROM articulos WHERE 'sql' = ANY (tags);

-- [inicio, fin) : incluye el inicio, excluye el fin
SELECT tstzrange('2026-03-01 10:00Z', '2026-03-01 11:00Z', '[)')
    && tstzrange('2026-03-01 10:30Z', '2026-03-01 12:00Z', '[)') AS se_solapan; -- true`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Evita arrays de claves foráneas (`autor_ids bigint[]`): no hay integridad referencial sobre sus elementos y las uniones se complican. Para relaciones muchos a muchos usa una tabla intermedia.",
        },
      ],
      keyTakeaways: [
        "Usa `bigint` con `GENERATED AS IDENTITY` para claves, `numeric` para dinero y `timestamptz` para instantes.",
        "`text` no es más lento que `varchar(n)`; limita longitudes solo cuando sea una regla real.",
        "`jsonb` es binario, indexable con GIN y soporta `@>`, `?`, SQL/JSON path y `JSON_TABLE` en la versión 17.",
        "Arrays para listas pequeñas; rangos para intervalos, idealmente con restricciones de exclusión.",
      ],
    },
    {
      slug: "postgresql-restricciones-e-integridad",
      title: "Restricciones e integridad de datos",
      summary:
        "PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK, NOT NULL y restricciones de exclusión: haz que PostgreSQL proteja tus reglas de negocio.",
      skillId: "postgresql",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "El código de la aplicación cambia, se reescribe y a veces tiene bugs; los datos sobreviven a todo eso. Las restricciones son la última línea de defensa: reglas que la base de datos verifica en cada escritura, sin importar desde qué servicio, script o consola llegue el cambio. Un esquema con buenas restricciones convierte bugs silenciosos en errores ruidosos y fáciles de corregir.",
        },
        { type: "h2", text: "Las restricciones básicas" },
        {
          type: "list",
          items: [
            "**`NOT NULL`:** la columna siempre tiene valor. Debería ser tu opción por defecto; permite `NULL` solo cuando ausencia de dato tiene significado.",
            "**`PRIMARY KEY`:** única y no nula; crea automáticamente un índice B-tree.",
            "**`UNIQUE`:** sin duplicados. Ojo: por defecto varios `NULL` no chocan entre sí; desde PostgreSQL 15 puedes usar `UNIQUE NULLS NOT DISTINCT` para tratarlos como iguales.",
            "**`CHECK`:** una expresión booleana que cada fila debe cumplir, como `precio >= 0`.",
            "**`FOREIGN KEY`:** el valor debe existir en la tabla referenciada, con acciones `ON DELETE` y `ON UPDATE` configurables.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE clientes (
  id     bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email  text NOT NULL,
  pais   char(2) NOT NULL CHECK (pais ~ '^[A-Z]{2}$'),
  CONSTRAINT clientes_email_uk UNIQUE (email)
);

CREATE TABLE pedidos (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id  bigint NOT NULL REFERENCES clientes (id) ON DELETE RESTRICT,
  estado      text NOT NULL DEFAULT 'pendiente'
              CHECK (estado IN ('pendiente', 'pagado', 'enviado', 'cancelado')),
  subtotal    numeric(12,2) NOT NULL CHECK (subtotal >= 0),
  descuento   numeric(12,2) NOT NULL DEFAULT 0,
  CONSTRAINT pedidos_descuento_ck CHECK (descuento BETWEEN 0 AND subtotal)
);

-- PostgreSQL NO indexa automáticamente las columnas FK: hazlo tú
CREATE INDEX pedidos_cliente_id_idx ON pedidos (cliente_id);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "PostgreSQL crea índice para PRIMARY KEY y UNIQUE, pero **no** para el lado que referencia en una FOREIGN KEY. Sin ese índice, cada `DELETE` en `clientes` recorre toda la tabla `pedidos` para verificar referencias y los joins sufren.",
        },
        { type: "h2", text: "Acciones referenciales y diferibilidad" },
        {
          type: "p",
          text: "`ON DELETE CASCADE` borra los hijos con el padre: cómodo para composiciones como pedido y líneas de pedido, peligroso para entidades independientes. `RESTRICT` o `NO ACTION` (el valor por defecto) impiden borrar un padre con hijos; `SET NULL` desvincula. Elige conscientemente: un `CASCADE` mal puesto puede borrar medio esquema con una sola sentencia.",
        },
        {
          type: "p",
          text: "Las restricciones `UNIQUE`, `PRIMARY KEY`, `FOREIGN KEY` y de exclusión pueden declararse `DEFERRABLE INITIALLY DEFERRED`, de modo que se verifiquen al hacer `COMMIT` y no en cada sentencia. Esto resuelve casos como intercambiar posiciones únicas entre dos filas o insertar registros con referencias circulares.",
        },
        { type: "h2", text: "Restricciones de exclusión" },
        {
          type: "p",
          text: "Una restricción `EXCLUDE` generaliza `UNIQUE`: en lugar de prohibir igualdad, prohíbe que dos filas cumplan simultáneamente un conjunto de operadores. El caso típico es impedir reservas solapadas de la misma sala. Requiere un índice GiST y la extensión `btree_gist` para combinar igualdad escalar con rangos.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE reservas (
  id       bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sala_id  int NOT NULL,
  periodo  tstzrange NOT NULL,
  EXCLUDE USING gist (sala_id WITH =, periodo WITH &&)
);

INSERT INTO reservas (sala_id, periodo)
VALUES (1, '[2026-05-10 09:00Z, 2026-05-10 10:00Z)');
-- Falla con conflicting key value violates exclusion constraint:
INSERT INTO reservas (sala_id, periodo)
VALUES (1, '[2026-05-10 09:30Z, 2026-05-10 11:00Z)');`,
        },
        { type: "h2", text: "Agregar restricciones a tablas grandes" },
        {
          type: "p",
          text: "Añadir una FK o un CHECK a una tabla con millones de filas valida todas las filas mientras mantiene un bloqueo. La técnica segura es en dos pasos: primero `ADD CONSTRAINT ... NOT VALID`, que solo aplica a filas nuevas y es casi instantáneo; luego `VALIDATE CONSTRAINT`, que revisa las filas existentes con un bloqueo más débil que permite lecturas y escrituras.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE pedidos ADD CONSTRAINT pedidos_total_ck CHECK (subtotal < 1000000) NOT VALID;
ALTER TABLE pedidos VALIDATE CONSTRAINT pedidos_total_ck;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Ponle nombre explícito a tus restricciones (`pedidos_descuento_ck`). Los mensajes de error serán legibles y tu aplicación podrá mapear cada violación a un error de negocio claro.",
        },
      ],
      keyTakeaways: [
        "Usa `NOT NULL` por defecto y expresa reglas de negocio con `CHECK`, `UNIQUE` y `FOREIGN KEY`.",
        "Indexa manualmente las columnas que referencian otra tabla; PostgreSQL no lo hace por ti.",
        "Las restricciones `EXCLUDE` con GiST impiden solapamientos, como reservas en la misma sala.",
        "En tablas grandes agrega restricciones con `NOT VALID` y valídalas después.",
      ],
    },
    // ───────────────────────── Intermedio ─────────────────────────
    {
      slug: "postgresql-indices-btree-gin-gist-brin",
      title: "Índices en PostgreSQL: B-tree, GIN, GiST, BRIN, parciales y de expresión",
      summary:
        "Qué índice usar en cada caso: B-tree, Hash, GIN para JSONB y arrays, GiST para rangos, BRIN para series temporales, parciales y de expresión.",
      skillId: "postgresql",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Un índice es una estructura auxiliar que permite encontrar filas sin leer la tabla completa. PostgreSQL ofrece varios métodos de acceso, cada uno optimizado para distintos operadores. Elegir bien marca la diferencia entre una consulta de 2 ms y otra de 20 segundos; elegir mal te deja con índices que ocupan disco, frenan las escrituras y nadie usa.",
        },
        { type: "h2", text: "B-tree: el caballo de batalla" },
        {
          type: "p",
          text: "Es el índice por defecto. Soporta igualdad, rangos (`<`, `>`, `BETWEEN`), `ORDER BY`, `IS NULL` y prefijos de `LIKE 'abc%'` (con collation C u operador `text_pattern_ops`). En índices compuestos el **orden de columnas importa**: un índice sobre `(cliente_id, creado_en)` sirve para filtrar por `cliente_id` o por `cliente_id` y rango de fechas, pero no es eficiente para filtrar solo por `creado_en`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Igualdad primero, rango u orden después
CREATE INDEX pedidos_cliente_fecha_idx ON pedidos (cliente_id, creado_en DESC);

-- Índice cubriente: INCLUDE añade columnas solo para permitir Index Only Scan
CREATE INDEX pedidos_cliente_cov_idx ON pedidos (cliente_id) INCLUDE (total, estado);

-- En producción: sin bloquear escrituras
CREATE INDEX CONCURRENTLY pedidos_estado_idx ON pedidos (estado);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`CREATE INDEX` normal bloquea las escrituras de la tabla mientras se construye. En producción usa `CREATE INDEX CONCURRENTLY`: tarda más y no puede correr dentro de una transacción, pero no detiene tu aplicación. Si falla, deja un índice `INVALID` que debes borrar y recrear.",
        },
        { type: "h2", text: "Parciales y de expresión" },
        {
          type: "p",
          text: "Un **índice parcial** indexa solo las filas que cumplen un `WHERE`. Si el 98 % de los pedidos están entregados y tus consultas operativas buscan los pendientes, un índice parcial es diminuto y rapidísimo. También sirve para unicidad condicional, como un email único solo entre usuarios no borrados.",
        },
        {
          type: "p",
          text: "Un **índice de expresión** indexa el resultado de una función. Si buscas `WHERE lower(email) = $1`, un índice sobre `email` no sirve; uno sobre `lower(email)` sí. La expresión de la consulta debe coincidir con la del índice.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE INDEX pedidos_pendientes_idx ON pedidos (creado_en) WHERE estado = 'pendiente';

CREATE UNIQUE INDEX usuarios_email_activo_uk
  ON usuarios (lower(email)) WHERE borrado_en IS NULL;

SELECT id FROM usuarios WHERE lower(email) = lower('Ana@Ejemplo.com') AND borrado_en IS NULL;`,
        },
        { type: "h2", text: "GIN: muchos valores por fila" },
        {
          type: "p",
          text: "GIN (Generalized Inverted Index) es un índice invertido: para cada elemento (clave JSON, elemento de array, lexema de texto) guarda la lista de filas que lo contienen. Es el índice para `jsonb` con `@>` y `?`, arrays con `@>` y `&&`, búsqueda de texto completo con `tsvector` y trigramas con `pg_trgm` para `LIKE '%texto%'`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- jsonb_path_ops: más pequeño y rápido, pero solo soporta @> (y operadores jsonpath)
CREATE INDEX productos_atributos_gin ON productos USING gin (atributos jsonb_path_ops);

CREATE INDEX articulos_tags_gin ON articulos USING gin (tags);

CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX clientes_nombre_trgm ON clientes USING gin (nombre gin_trgm_ops);`,
        },
        {
          type: "p",
          text: "GIN es costoso de actualizar; por eso usa una **lista pendiente** (`fastupdate`) que acumula inserciones y las integra luego. Es un buen trade-off para lecturas frecuentes, pero ten en cuenta su impacto en tablas con muchísimas escrituras.",
        },
        { type: "h2", text: "GiST, BRIN y Hash" },
        {
          type: "list",
          items: [
            "**GiST:** árbol balanceado genérico para datos que se solapan: rangos, geometrías (PostGIS), búsqueda de vecinos más cercanos (`ORDER BY punto <-> $1`) y restricciones de exclusión.",
            "**SP-GiST:** particiona el espacio de forma no balanceada; útil para quadtrees, prefijos o direcciones IP.",
            "**BRIN:** guarda solo el mínimo y máximo por bloque de páginas. Ocupa kilobytes en tablas de cientos de gigas y es ideal cuando el valor está **correlacionado con el orden físico**, como `creado_en` en una tabla de eventos que solo recibe inserciones.",
            "**Hash:** solo igualdad. Desde la versión 10 es durable, pero rara vez supera a un B-tree en la práctica.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE INDEX eventos_creado_brin ON eventos USING brin (creado_en) WITH (pages_per_range = 64);
CREATE INDEX reservas_periodo_gist ON reservas USING gist (periodo);`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Revisa `pg_stat_user_indexes`: un índice con `idx_scan = 0` tras semanas en producción probablemente sobra. Cada índice extra encarece cada `INSERT` y `UPDATE` y puede impedir las actualizaciones HOT.",
        },
      ],
      keyTakeaways: [
        "B-tree para igualdad, rangos y orden; en índices compuestos va primero la igualdad.",
        "Parciales para subconjuntos frecuentes y unicidad condicional; de expresión para `lower(email)` y similares.",
        "GIN para JSONB, arrays, texto completo y trigramas; GiST para rangos, geometría y exclusión.",
        "BRIN es minúsculo y eficaz cuando los datos están físicamente ordenados por la columna.",
        "En producción crea índices con `CONCURRENTLY` y elimina los que no se usan.",
      ],
    },
    {
      slug: "postgresql-explain-analyze-planes",
      title: "EXPLAIN ANALYZE: leer planes de ejecución",
      summary:
        "Aprende a leer EXPLAIN ANALYZE en PostgreSQL: nodos de escaneo y join, estimaciones vs realidad, BUFFERS y cómo diagnosticar consultas lentas.",
      skillId: "postgresql",
      level: "intermedio",
      minutes: 20,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "SQL es declarativo: dices qué quieres y el **planificador** decide cómo obtenerlo. Para ello estima cuántas filas devolverá cada paso usando estadísticas y elige el plan de menor costo. Cuando una consulta es lenta, casi siempre es porque el planificador eligió mal (estimaciones erróneas) o porque no tenía una buena opción (falta un índice). `EXPLAIN` es tu ventana a esa decisión.",
        },
        { type: "h2", text: "EXPLAIN vs EXPLAIN ANALYZE" },
        {
          type: "p",
          text: "`EXPLAIN` muestra el plan estimado sin ejecutar. `EXPLAIN ANALYZE` **ejecuta de verdad** la consulta y añade tiempos y filas reales. Agrega `BUFFERS` para ver cuántas páginas vinieron de caché (`shared hit`) y cuántas del disco (`read`). En PostgreSQL 17 también puedes usar `SERIALIZE` para medir el costo de convertir el resultado y `MEMORY` para ver la memoria del planificador.",
        },
        {
          type: "code",
          lang: "sql",
          code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT c.nombre, sum(p.total) AS gastado
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id
WHERE p.creado_en >= now() - interval '30 days'
GROUP BY c.nombre
ORDER BY gastado DESC
LIMIT 10;`,
        },
        {
          type: "code",
          lang: "text",
          code: `Limit  (cost=2412.50..2412.53 rows=10 width=40) (actual time=18.2..18.3 rows=10 loops=1)
  ->  Sort  (cost=2412.50..2437.50 rows=10000 width=40) (actual time=18.2..18.2 rows=10 loops=1)
        Sort Key: (sum(p.total)) DESC
        Sort Method: top-N heapsort  Memory: 26kB
        ->  HashAggregate  (actual time=15.9..17.1 rows=8123 loops=1)
              ->  Hash Join  (actual time=1.9..12.4 rows=24980 loops=1)
                    Hash Cond: (p.cliente_id = c.id)
                    ->  Index Scan using pedidos_creado_idx on pedidos p
                          (cost=0.43..812.0 rows=25500 width=16) (actual time=0.02..5.1 rows=24980 loops=1)
                          Index Cond: (creado_en >= (now() - '30 days'::interval))
                          Buffers: shared hit=412
                    ->  Hash  (actual time=1.8..1.8 rows=10000 loops=1)
                          ->  Seq Scan on clientes c  (actual time=0.01..0.9 rows=10000 loops=1)
Planning Time: 0.4 ms
Execution Time: 18.5 ms`,
          caption: "El plan se lee de adentro hacia afuera: los nodos más indentados se ejecutan primero.",
        },
        { type: "h2", text: "Los nodos que verás" },
        {
          type: "list",
          items: [
            "**Seq Scan:** lee toda la tabla. No es malo en sí: en tablas pequeñas o cuando devuelves gran parte de las filas es lo más eficiente.",
            "**Index Scan:** recorre el índice y visita la tabla por cada coincidencia. Ideal para pocas filas.",
            "**Index Only Scan:** responde solo con el índice, sin tocar la tabla, si las columnas están en él y las páginas están marcadas como visibles en el visibility map (de ahí la importancia de VACUUM).",
            "**Bitmap Index Scan + Bitmap Heap Scan:** junta las coincidencias en un mapa de bits y lee las páginas en orden físico. Útil para cantidades medianas o para combinar varios índices con `BitmapAnd` y `BitmapOr`.",
            "**Nested Loop:** por cada fila externa busca en la interna. Excelente si la externa es pequeña y la interna tiene índice.",
            "**Hash Join:** construye una tabla hash con la relación menor. Bueno para joins grandes por igualdad.",
            "**Merge Join:** une dos entradas ordenadas; eficiente si ya vienen ordenadas por un índice.",
          ],
        },
        { type: "h2", text: "Estimado vs real: el diagnóstico clave" },
        {
          type: "p",
          text: "Compara `rows=` estimado con `rows=` real en cada nodo. Si el planificador esperaba 10 filas y llegaron 500 000, probablemente eligió un Nested Loop desastroso. Recuerda multiplicar las filas reales por `loops`: un nodo con `rows=100 loops=5000` procesó medio millón de filas. Las causas típicas de malas estimaciones son estadísticas desactualizadas, columnas correlacionadas y predicados sobre expresiones.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ANALYZE pedidos;  -- refresca estadísticas

-- Más detalle de histograma para una columna con distribución sesgada
ALTER TABLE pedidos ALTER COLUMN estado SET STATISTICS 1000;

-- Estadísticas extendidas para columnas correlacionadas
CREATE STATISTICS pedidos_ciudad_pais (dependencies, ndistinct) ON ciudad, pais FROM pedidos;
ANALYZE pedidos;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "`EXPLAIN ANALYZE` ejecuta la sentencia. Con `UPDATE` o `DELETE` hazlo dentro de `BEGIN; ... ROLLBACK;` o modificarás datos reales.",
        },
        { type: "h2", text: "Un método para optimizar" },
        {
          type: "list",
          ordered: true,
          items: [
            "Encuentra las consultas que más tiempo total consumen con la extensión `pg_stat_statements`, no la más lenta de una sola vez.",
            "Ejecuta `EXPLAIN (ANALYZE, BUFFERS)` con parámetros reales.",
            "Busca el nodo donde se va el tiempo y donde las estimaciones divergen.",
            "Corrige la causa: índice adecuado, estadísticas, reescritura de la consulta o ajuste de `work_mem` si ves `Sort Method: external merge Disk`.",
            "Vuelve a medir. Optimizar sin medir es adivinar.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para visualizar planes largos, pega el resultado de `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)` en una herramienta de visualización de planes; detectarás el nodo caro de un vistazo.",
        },
      ],
      keyTakeaways: [
        "`EXPLAIN` estima; `EXPLAIN ANALYZE` ejecuta y muestra la realidad; agrega `BUFFERS` para ver I/O.",
        "Lee el plan de adentro hacia afuera y compara filas estimadas con reales multiplicadas por `loops`.",
        "Las malas estimaciones se corrigen con `ANALYZE`, más estadísticas o `CREATE STATISTICS`.",
        "Prioriza por tiempo total con `pg_stat_statements` y mide antes y después de cada cambio.",
      ],
    },
    {
      slug: "postgresql-ctes-y-funciones-de-ventana",
      title: "CTEs, consultas recursivas y funciones de ventana",
      summary:
        "Escribe SQL analítico legible en PostgreSQL con WITH, CTEs recursivas, ROW_NUMBER, RANK, LAG, sumas acumuladas, DISTINCT ON y LATERAL.",
      skillId: "postgresql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Muchas preguntas de negocio —el top 3 de productos por categoría, el crecimiento mes a mes, el árbol de una organización— parecen requerir lógica en la aplicación. Con CTEs y funciones de ventana las resuelves en una sola consulta, más rápida y más fácil de revisar.",
        },
        { type: "h2", text: "CTEs con WITH" },
        {
          type: "p",
          text: "Una **Common Table Expression** nombra una subconsulta para usarla después, como variables en un programa. Desde PostgreSQL 12, una CTE no recursiva usada una sola vez se **integra** en la consulta principal, así que el planificador puede empujar filtros dentro de ella. Si quieres forzar que se calcule una vez y se reutilice, usa `MATERIALIZED`; para forzar la integración, `NOT MATERIALIZED`.",
        },
        {
          type: "code",
          lang: "sql",
          code: `WITH ventas_mes AS (
  SELECT date_trunc('month', creado_en) AS mes, sum(total) AS ventas
  FROM pedidos
  WHERE estado = 'pagado'
  GROUP BY 1
)
SELECT mes,
       ventas,
       ventas - lag(ventas) OVER (ORDER BY mes)                       AS diferencia,
       round(100.0 * (ventas / lag(ventas) OVER (ORDER BY mes) - 1), 1) AS crecimiento_pct
FROM ventas_mes
ORDER BY mes;`,
        },
        {
          type: "p",
          text: "PostgreSQL también permite CTEs que modifican datos (`WITH borrados AS (DELETE ... RETURNING *) INSERT INTO archivo SELECT * FROM borrados`), muy útiles para mover filas entre tablas de forma atómica.",
        },
        { type: "h2", text: "CTEs recursivas" },
        {
          type: "p",
          text: "Una CTE `RECURSIVE` tiene un término inicial y un término recursivo unidos con `UNION ALL`. El término recursivo se ejecuta repetidamente sobre las filas producidas en la iteración anterior hasta que no produce nada nuevo. Es la herramienta para jerarquías: organigramas, categorías anidadas, hilos de comentarios o grafos de dependencias.",
        },
        {
          type: "code",
          lang: "sql",
          code: `WITH RECURSIVE cadena AS (
  SELECT id, nombre, jefe_id, 0 AS nivel, ARRAY[id] AS ruta
  FROM empleados
  WHERE jefe_id IS NULL                -- término inicial: la raíz
  UNION ALL
  SELECT e.id, e.nombre, e.jefe_id, c.nivel + 1, c.ruta || e.id
  FROM empleados e
  JOIN cadena c ON e.jefe_id = c.id
  WHERE NOT e.id = ANY (c.ruta)        -- protección contra ciclos
)
SELECT repeat('  ', nivel) || nombre AS organigrama
FROM cadena
ORDER BY ruta;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Si los datos tienen ciclos, una CTE recursiva sin protección no termina. Lleva la ruta recorrida en un array o usa la cláusula estándar `CYCLE id SET es_ciclo USING ruta` disponible desde PostgreSQL 14.",
        },
        { type: "h2", text: "Funciones de ventana" },
        {
          type: "p",
          text: "Una función de ventana calcula un valor para cada fila a partir de un conjunto de filas relacionadas, **sin colapsarlas** como hace `GROUP BY`. La cláusula `OVER` define la ventana: `PARTITION BY` la divide en grupos, `ORDER BY` ordena dentro de cada grupo y el marco (`ROWS BETWEEN ...`) delimita qué filas entran en el cálculo.",
        },
        {
          type: "list",
          items: [
            "**`row_number()`:** numeración única 1, 2, 3 sin empates.",
            "**`rank()` y `dense_rank()`:** con empates; `rank` deja huecos (1, 1, 3) y `dense_rank` no (1, 1, 2).",
            "**`lag()` y `lead()`:** valor de la fila anterior o siguiente.",
            "**`sum()`, `avg()`, `count()` con `OVER`:** totales acumulados o promedios móviles.",
            "**`first_value()`, `ntile()`, `percent_rank()`:** primeros valores, cuantiles y percentiles.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT *
FROM (
  SELECT categoria, nombre, ventas,
         dense_rank() OVER (PARTITION BY categoria ORDER BY ventas DESC) AS pos,
         sum(ventas) OVER (PARTITION BY categoria) AS total_categoria,
         avg(ventas) OVER (ORDER BY nombre ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS media_movil
  FROM productos_ventas
) t
WHERE pos <= 3;`,
          caption: "Las funciones de ventana no pueden ir en WHERE: filtra en una subconsulta o CTE.",
        },
        { type: "h2", text: "Atajos propios de PostgreSQL" },
        {
          type: "p",
          text: "`DISTINCT ON (expr)` devuelve la primera fila de cada grupo según el `ORDER BY`, ideal para obtener el último pedido de cada cliente. `LATERAL` permite que una subconsulta en el `FROM` haga referencia a columnas de tablas anteriores, como un bucle por fila que con el índice adecuado es muy eficiente para el patrón top-N por grupo.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT DISTINCT ON (cliente_id) cliente_id, id, total, creado_en
FROM pedidos
ORDER BY cliente_id, creado_en DESC;

SELECT c.id, ult.*
FROM clientes c
CROSS JOIN LATERAL (
  SELECT id, total FROM pedidos p
  WHERE p.cliente_id = c.id
  ORDER BY creado_en DESC LIMIT 3
) ult;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Cuando uses la misma ventana varias veces, decláralas una vez con `WINDOW w AS (PARTITION BY categoria ORDER BY ventas DESC)` y referencia `OVER w`: más legible y sin repetir.",
        },
      ],
      keyTakeaways: [
        "Las CTEs organizan consultas; desde PG 12 se integran salvo que uses `MATERIALIZED`.",
        "`WITH RECURSIVE` recorre jerarquías; protégete contra ciclos con una ruta o `CYCLE`.",
        "Las funciones de ventana calculan por fila sin agrupar; filtra su resultado en una subconsulta.",
        "`DISTINCT ON` y `LATERAL` resuelven elegantemente el patrón primero o top-N por grupo.",
      ],
    },
    {
      slug: "postgresql-transacciones-y-niveles-de-aislamiento",
      title: "Transacciones y niveles de aislamiento",
      summary:
        "ACID en PostgreSQL: BEGIN, COMMIT, SAVEPOINT, Read Committed, Repeatable Read y Serializable, anomalías y cómo reintentar transacciones.",
      skillId: "postgresql",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Una transacción agrupa varias operaciones en una unidad de **todo o nada**. Transferir dinero entre cuentas es el ejemplo clásico: restar de una y sumar a otra deben ocurrir juntas o no ocurrir. PostgreSQL garantiza las propiedades ACID —atomicidad, consistencia, aislamiento y durabilidad—, pero el aislamiento tiene matices que todo backend debe entender para evitar bugs que solo aparecen bajo carga.",
        },
        { type: "h2", text: "Lo básico: BEGIN, COMMIT, ROLLBACK y SAVEPOINT" },
        {
          type: "p",
          text: "Sin un `BEGIN` explícito, cada sentencia es su propia transacción (autocommit). Dentro de una transacción, si una sentencia falla, la transacción queda abortada y todo lo que sigue falla hasta el `ROLLBACK`. Los **savepoints** permiten deshacer solo una parte.",
        },
        {
          type: "code",
          lang: "sql",
          code: `BEGIN;
UPDATE cuentas SET saldo = saldo - 100 WHERE id = 1;
UPDATE cuentas SET saldo = saldo + 100 WHERE id = 2;

SAVEPOINT antes_de_auditar;
INSERT INTO auditoria (evento) VALUES ('transferencia');  -- si esto falla...
ROLLBACK TO SAVEPOINT antes_de_auditar;                   -- ...solo deshacemos esto

COMMIT;`,
        },
        {
          type: "callout",
          tone: "info",
          text: "En PostgreSQL el DDL también es transaccional: puedes hacer `CREATE TABLE`, `ALTER TABLE` y `INSERT` en la misma transacción y revertirlo todo con `ROLLBACK`. Es oro para migraciones. Excepciones notables: `CREATE INDEX CONCURRENTLY` y `VACUUM`.",
        },
        { type: "h2", text: "Los tres niveles reales" },
        {
          type: "p",
          text: "El estándar SQL define cuatro niveles de aislamiento según qué anomalías permiten. PostgreSQL acepta los cuatro nombres, pero `READ UNCOMMITTED` se comporta como `READ COMMITTED`: nunca verás lecturas sucias.",
        },
        {
          type: "list",
          items: [
            "**Read Committed (por defecto):** cada **sentencia** ve una foto de los datos confirmados al momento en que empieza. Dos `SELECT` en la misma transacción pueden ver datos distintos.",
            "**Repeatable Read:** toda la **transacción** ve la foto tomada en su primera sentencia. Si intentas actualizar una fila que otra transacción modificó y confirmó después de tu foto, recibes un error de serialización.",
            "**Serializable:** garantiza que el resultado equivale a ejecutar las transacciones una tras otra. Usa SSI (Serializable Snapshot Isolation): monitoriza dependencias de lectura y escritura y aborta una transacción cuando detecta un patrón peligroso.",
          ],
        },
        { type: "h2", text: "Anomalías que debes reconocer" },
        {
          type: "p",
          text: "El **lost update** aparece cuando lees un valor, lo calculas en la aplicación y lo escribes de vuelta: dos procesos leen saldo 100, ambos escriben 90 y se pierde un descuento. En Read Committed se evita con actualizaciones atómicas (`SET saldo = saldo - 10`) o con `SELECT ... FOR UPDATE`.",
        },
        {
          type: "p",
          text: "El **write skew** es más sutil: dos médicos de guardia consultan que hay dos personas de turno, cada uno se da de baja en su propia fila y ambos confirman. Ninguna fila fue modificada por los dos, así que Repeatable Read no lo detecta; Serializable sí, y aborta a uno de ellos.",
        },
        {
          type: "code",
          lang: "sql",
          code: `BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT count(*) FROM guardias WHERE turno = '2026-06-01' AND activo;
-- la aplicación verifica que hay más de 1
UPDATE guardias SET activo = false WHERE turno = '2026-06-01' AND medico_id = 7;
COMMIT;
-- Si otra transacción hizo lo mismo en paralelo, una recibirá:
-- ERROR: could not serialize access due to read/write dependencies among transactions
-- SQLSTATE 40001`,
        },
        { type: "h2", text: "Reintentar es parte del contrato" },
        {
          type: "p",
          text: "Con Repeatable Read y Serializable, los errores `40001` (serialization_failure) y `40P01` (deadlock_detected) no son bugs: son la forma en que la base te pide que **repitas la transacción completa**. Tu capa de acceso a datos debe envolver estas transacciones en un bucle de reintentos con backoff, repitiendo también las lecturas, no solo el `COMMIT`.",
        },
        {
          type: "code",
          lang: "python",
          code: `import random, time
import psycopg
from psycopg import errors

def con_reintentos(conn: psycopg.Connection, trabajo, max_intentos: int = 5):
    for intento in range(max_intentos):
        try:
            with conn.transaction():
                conn.execute("SET TRANSACTION ISOLATION LEVEL SERIALIZABLE")
                return trabajo(conn)
        except (errors.SerializationFailure, errors.DeadlockDetected):
            time.sleep((2 ** intento) * 0.05 + random.random() * 0.05)
    raise RuntimeError("La transacción no pudo completarse tras varios intentos")`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Mantén las transacciones **cortas**: nada de llamadas HTTP ni esperas del usuario dentro de ellas. Una transacción abierta retiene bloqueos e impide que VACUUM limpie filas muertas en toda la base. Configura `idle_in_transaction_session_timeout` como red de seguridad.",
        },
      ],
      keyTakeaways: [
        "Read Committed toma una foto por sentencia; Repeatable Read, una por transacción.",
        "Serializable (SSI) evita también el write skew a cambio de abortar transacciones conflictivas.",
        "Los errores `40001` y `40P01` se resuelven reintentando la transacción completa.",
        "Evita lost updates con actualizaciones atómicas o `SELECT ... FOR UPDATE`.",
        "Transacciones cortas: nunca esperes red o usuarios con una transacción abierta.",
      ],
    },
    // ───────────────────────── Avanzado ─────────────────────────
    {
      slug: "postgresql-mvcc-y-vacuum",
      title: "MVCC, VACUUM y autovacuum por dentro",
      summary:
        "Cómo PostgreSQL versiona filas con MVCC, por qué existe el bloat, cómo funcionan VACUUM y autovacuum y cómo evitar el wraparound de XID.",
      skillId: "postgresql",
      level: "avanzado",
      minutes: 22,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "PostgreSQL permite que los lectores nunca bloqueen a los escritores ni los escritores a los lectores. Lo logra con **MVCC** (Multi-Version Concurrency Control): en lugar de sobrescribir una fila, crea una versión nueva y deja la anterior para quien todavía la necesite. Esta elegancia tiene un precio que debes saber pagar: las versiones viejas hay que limpiarlas, y de eso se encarga VACUUM.",
        },
        { type: "h2", text: "Tuplas, xmin y xmax" },
        {
          type: "p",
          text: "Cada versión de fila (tupla) guarda en su cabecera `xmin`, el id de la transacción que la creó, y `xmax`, el de la transacción que la borró o reemplazó. Un `UPDATE` es en realidad un `DELETE` lógico más un `INSERT`: marca `xmax` en la versión vieja y escribe una nueva. Cada transacción tiene un **snapshot** que define qué ids de transacción considera confirmados, y con él decide qué versiones son visibles.",
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE demo (id int PRIMARY KEY, v text);
INSERT INTO demo VALUES (1, 'a');
SELECT xmin, xmax, ctid, * FROM demo;   -- ctid = (página, posición)
UPDATE demo SET v = 'b' WHERE id = 1;
SELECT xmin, xmax, ctid, * FROM demo;   -- nuevo ctid: es otra tupla física`,
        },
        { type: "h2", text: "Tuplas muertas y bloat" },
        {
          type: "p",
          text: "Cuando ninguna transacción activa puede ver una versión vieja, esta se vuelve una **tupla muerta**. Sigue ocupando espacio en la página y en los índices hasta que VACUUM la recolecte. Si las tuplas muertas se acumulan más rápido de lo que se limpian, la tabla crece sin que crezcan los datos útiles: eso es el **bloat**, que hace más lentos los escaneos y desperdicia caché.",
        },
        {
          type: "list",
          items: [
            "**`VACUUM`:** marca el espacio de tuplas muertas como reutilizable, actualiza el visibility map y el free space map. No bloquea lecturas ni escrituras, pero normalmente no devuelve espacio al sistema operativo.",
            "**`VACUUM FULL`:** reescribe la tabla compacta y sí libera disco, pero toma un bloqueo `ACCESS EXCLUSIVE` que detiene todo acceso. En producción se prefiere la extensión `pg_repack`.",
            "**`ANALYZE`:** no limpia nada; actualiza las estadísticas del planificador. Autovacuum también lo ejecuta.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "PostgreSQL 17 rediseñó la memoria de VACUUM con una estructura más compacta para los ids de tuplas muertas, consumiendo hasta 20 veces menos memoria y evitando múltiples pasadas sobre los índices en tablas grandes.",
        },
        { type: "h2", text: "Actualizaciones HOT" },
        {
          type: "p",
          text: "Si un `UPDATE` no modifica ninguna columna indexada y hay espacio libre en la misma página, PostgreSQL hace un **Heap-Only Tuple update**: la nueva versión queda en la misma página y los índices no se tocan. Es mucho más barato. Para favorecerlo, evita indexar columnas que cambian a menudo (como `actualizado_en`) y considera un `fillfactor` menor a 100 en tablas muy actualizadas.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE sesiones SET (fillfactor = 80);

SELECT relname, n_live_tup, n_dead_tup, n_tup_upd, n_tup_hot_upd,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 10;`,
        },
        { type: "h2", text: "Ajustar autovacuum" },
        {
          type: "p",
          text: "Autovacuum lanza un VACUUM sobre una tabla cuando sus tuplas muertas superan `autovacuum_vacuum_threshold + autovacuum_vacuum_scale_factor * filas`. Con el factor por defecto de 0.2, una tabla de 100 millones de filas espera 20 millones de tuplas muertas antes de limpiarse: demasiado. En tablas grandes y calientes ajusta los parámetros por tabla y dale a autovacuum más presupuesto de I/O.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE eventos SET (
  autovacuum_vacuum_scale_factor = 0.01,
  autovacuum_analyze_scale_factor = 0.02,
  autovacuum_vacuum_cost_limit = 2000
);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El enemigo número uno de VACUUM es una transacción larga o una sesión `idle in transaction`: mientras su snapshot exista, ninguna tupla más nueva que él puede limpiarse en **toda la base**. Lo mismo ocurre con slots de replicación abandonados y réplicas con `hot_standby_feedback` y consultas eternas.",
        },
        { type: "h2", text: "Wraparound de XID" },
        {
          type: "p",
          text: "Los ids de transacción son de 32 bits y se reutilizan circularmente. Para que las filas antiguas no parezcan del futuro, VACUUM las **congela** (freeze), marcándolas como visibles para todos. Si una tabla pasa demasiado tiempo sin congelarse, PostgreSQL lanza VACUUM agresivos y, en el límite, deja de aceptar escrituras para protegerse. Monitoriza la edad de las transacciones por base y por tabla.",
        },
        {
          type: "code",
          lang: "sql",
          code: `SELECT datname, age(datfrozenxid) AS edad_xid
FROM pg_database ORDER BY edad_xid DESC;
-- Alerta temprana si se acerca a autovacuum_freeze_max_age (200 millones por defecto)`,
        },
      ],
      keyTakeaways: [
        "MVCC crea una nueva versión de fila por cada UPDATE; los snapshots deciden qué es visible.",
        "Las tuplas muertas generan bloat; VACUUM las recicla sin bloquear, VACUUM FULL bloquea todo.",
        "Las actualizaciones HOT evitan tocar índices; no indexes columnas que cambian a menudo.",
        "Ajusta autovacuum por tabla y elimina transacciones largas que impiden la limpieza.",
        "Vigila `age(datfrozenxid)` para prevenir el wraparound de ids de transacción.",
      ],
    },
    {
      slug: "postgresql-bloqueos-y-concurrencia",
      title: "Bloqueos, concurrencia y migraciones sin downtime",
      summary:
        "Bloqueos de tabla y de fila en PostgreSQL: FOR UPDATE, SKIP LOCKED, deadlocks, advisory locks y cómo migrar esquemas sin detener producción.",
      skillId: "postgresql",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Gracias a MVCC, un `SELECT` normal no bloquea a nadie. Pero las escrituras sobre la misma fila sí se esperan entre sí, y muchas operaciones de esquema toman bloqueos de tabla que pueden congelar tu aplicación. Entender los bloqueos es lo que separa una migración tranquila de un incidente a las tres de la mañana.",
        },
        { type: "h2", text: "Bloqueos de tabla" },
        {
          type: "p",
          text: "PostgreSQL tiene ocho modos de bloqueo a nivel de tabla. No necesitas memorizar la matriz completa, pero sí los más comunes y con qué chocan:",
        },
        {
          type: "list",
          items: [
            "**ACCESS SHARE:** lo toma cualquier `SELECT`. Solo choca con ACCESS EXCLUSIVE.",
            "**ROW EXCLUSIVE:** lo toman `INSERT`, `UPDATE` y `DELETE`. No choca entre escritores normales.",
            "**SHARE UPDATE EXCLUSIVE:** `VACUUM`, `ANALYZE`, `CREATE INDEX CONCURRENTLY`. Permite lecturas y escrituras.",
            "**SHARE:** `CREATE INDEX` sin CONCURRENTLY. Bloquea escrituras.",
            "**ACCESS EXCLUSIVE:** muchos `ALTER TABLE`, `DROP`, `TRUNCATE`, `VACUUM FULL`. Bloquea **todo**, incluso los `SELECT`.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "La cola de bloqueos es FIFO. Si un `ALTER TABLE` espera un ACCESS EXCLUSIVE detrás de una consulta larga, todas las consultas nuevas, incluidos los `SELECT`, se encolan detrás del ALTER. Por eso en migraciones siempre usa `SET lock_timeout = '3s'` y reintenta si falla.",
        },
        { type: "h2", text: "Bloqueos de fila" },
        {
          type: "p",
          text: "`UPDATE` y `DELETE` bloquean las filas que tocan hasta el fin de la transacción. Puedes tomar esos bloqueos explícitamente al leer: `FOR UPDATE` (voy a modificar), `FOR NO KEY UPDATE` (modificaré sin tocar la clave, el que usa `UPDATE` normal), `FOR SHARE` y `FOR KEY SHARE` (el que toman las FK al verificar). Las variantes `NOWAIT` y `SKIP LOCKED` cambian qué pasa si la fila ya está bloqueada.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Cola de trabajos: cada worker toma uno distinto sin esperar a los demás
WITH siguiente AS (
  SELECT id FROM trabajos
  WHERE estado = 'pendiente'
  ORDER BY prioridad DESC, creado_en
  LIMIT 1
  FOR UPDATE SKIP LOCKED
)
UPDATE trabajos t
SET estado = 'en_proceso', tomado_en = now()
FROM siguiente
WHERE t.id = siguiente.id
RETURNING t.*;`,
          caption: "`SKIP LOCKED` convierte una tabla en una cola concurrente confiable.",
        },
        { type: "h2", text: "Deadlocks" },
        {
          type: "p",
          text: "Un deadlock ocurre cuando la transacción A espera un bloqueo de B y B espera uno de A. Tras `deadlock_timeout` (1 s por defecto) PostgreSQL revisa el grafo de esperas, aborta una de ellas con el error `40P01` y la otra continúa. La prevención clásica es **adquirir bloqueos siempre en el mismo orden**, por ejemplo actualizando las cuentas de una transferencia ordenadas por id.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- ¿Quién bloquea a quién?
SELECT bloqueado.pid  AS pid_bloqueado,
       left(bloqueado.query, 50) AS consulta_bloqueada,
       bloqueador.pid AS pid_bloqueador,
       left(bloqueador.query, 50) AS consulta_bloqueadora,
       bloqueador.state
FROM pg_stat_activity bloqueado
JOIN LATERAL unnest(pg_blocking_pids(bloqueado.pid)) AS b(pid) ON true
JOIN pg_stat_activity bloqueador ON bloqueador.pid = b.pid;`,
        },
        { type: "h2", text: "Advisory locks" },
        {
          type: "p",
          text: "Los **advisory locks** son bloqueos con significado definido por tu aplicación, identificados por un entero. Sirven para garantizar que un cron se ejecute en una sola instancia o serializar operaciones por cliente. `pg_try_advisory_lock(n)` devuelve false si ya está tomado; `pg_advisory_xact_lock(n)` se libera solo al terminar la transacción, lo que es más seguro con poolers en modo transacción.",
        },
        { type: "h2", text: "Migraciones sin downtime" },
        {
          type: "list",
          ordered: true,
          items: [
            "Fija `lock_timeout` y `statement_timeout` en la sesión de migración.",
            "Agregar una columna nullable o con `DEFAULT` constante es instantáneo desde PostgreSQL 11; cambiar su tipo suele reescribir la tabla.",
            "Crea índices con `CONCURRENTLY` y restricciones con `NOT VALID` más `VALIDATE CONSTRAINT`.",
            "Para `NOT NULL` en tablas grandes, primero agrega `CHECK (col IS NOT NULL) NOT VALID`, valídalo y luego `SET NOT NULL` aprovecha la restricción validada.",
            "Renombrar o borrar columnas en varias fases: despliega código compatible con ambos esquemas antes del cambio.",
          ],
        },
        {
          type: "p",
          text: "Un ejemplo concreto: agregar una FK a `pedidos` con `ALTER TABLE pedidos ADD CONSTRAINT ... REFERENCES clientes (id) NOT VALID` toma un bloqueo breve en ambas tablas; el posterior `VALIDATE CONSTRAINT` usa SHARE UPDATE EXCLUSIVE en `pedidos` y ROW SHARE en `clientes`, así que la aplicación sigue leyendo y escribiendo mientras se revisan millones de filas. La diferencia con hacerlo en un solo paso puede ser de minutos de caída.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Activa `log_lock_waits = on`: cualquier espera de bloqueo mayor a `deadlock_timeout` quedará en el log con las consultas implicadas, una pista invaluable en incidentes.",
        },
      ],
      keyTakeaways: [
        "ACCESS EXCLUSIVE bloquea incluso lecturas y la cola es FIFO: usa `lock_timeout` en migraciones.",
        "`FOR UPDATE SKIP LOCKED` permite colas de trabajo concurrentes en una tabla.",
        "Evita deadlocks adquiriendo bloqueos en un orden consistente y reintenta ante `40P01`.",
        "Los advisory locks coordinan procesos de aplicación usando la base como árbitro.",
      ],
    },
    {
      slug: "postgresql-particionamiento-y-extensiones",
      title: "Particionamiento declarativo y extensiones",
      summary:
        "Particiona tablas grandes por rango, lista o hash en PostgreSQL y aprovecha extensiones como pg_stat_statements, pg_trgm, PostGIS y pgvector.",
      skillId: "postgresql",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Cuando una tabla de eventos llega a miles de millones de filas, borrar datos viejos con `DELETE` genera bloat masivo, los índices dejan de caber en memoria y el mantenimiento se vuelve una tortura. El particionamiento divide una tabla lógica en varias tablas físicas. Y las extensiones convierten a PostgreSQL en una plataforma: búsqueda difusa, datos geoespaciales o vectores para IA sin cambiar de motor.",
        },
        { type: "h2", text: "Particionamiento declarativo" },
        {
          type: "p",
          text: "Defines una tabla padre con `PARTITION BY` y creas particiones que cubren porciones de la clave. La tabla padre no guarda datos; cada fila va a la partición correspondiente. Hay tres estrategias:",
        },
        {
          type: "list",
          items: [
            "**RANGE:** por intervalos, típicamente fechas. Es la más usada para series temporales y retención.",
            "**LIST:** por valores discretos, como país o tenant.",
            "**HASH:** reparte uniformemente por módulo de un hash, útil para dividir carga sin un criterio natural.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `CREATE TABLE eventos (
  id         bigint GENERATED ALWAYS AS IDENTITY,
  tenant_id  bigint NOT NULL,
  tipo       text NOT NULL,
  datos      jsonb,
  creado_en  timestamptz NOT NULL,
  PRIMARY KEY (id, creado_en)        -- la PK debe incluir la clave de partición
) PARTITION BY RANGE (creado_en);

CREATE TABLE eventos_2026_06 PARTITION OF eventos
  FOR VALUES FROM ('2026-06-01') TO ('2026-07-01');
CREATE TABLE eventos_2026_07 PARTITION OF eventos
  FOR VALUES FROM ('2026-07-01') TO ('2026-08-01');
CREATE TABLE eventos_default PARTITION OF eventos DEFAULT;

-- Un índice en el padre se crea en todas las particiones
CREATE INDEX ON eventos (tenant_id, creado_en);

-- Retención: instantáneo y sin bloat
ALTER TABLE eventos DETACH PARTITION eventos_2026_06;  -- CONCURRENTLY no se admite si existe partición DEFAULT
DROP TABLE eventos_2026_06;`,
        },
        {
          type: "p",
          text: "La gran ganancia es el **partition pruning**: si la consulta filtra por `creado_en`, el planificador descarta las particiones irrelevantes, tanto al planificar como en ejecución con parámetros. Verás en `EXPLAIN` solo las particiones tocadas.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "El particionamiento no es una optimización gratuita. Si tus consultas no filtran por la clave de partición, tocarán todas las particiones y serán más lentas. Las restricciones UNIQUE deben incluir la clave de partición, y cientos de particiones aumentan el tiempo de planificación. Particiona por necesidades de mantenimiento y retención, no por moda.",
        },
        {
          type: "p",
          text: "Crear particiones a mano cada mes es frágil; la extensión `pg_partman` o un job programado deben crear las futuras con antelación. Mantén una partición `DEFAULT` vacía como red de seguridad y alerta si recibe filas, porque crear después una partición que solape con datos en la DEFAULT requiere revisarla entera.",
        },
        { type: "h2", text: "Extensiones: PostgreSQL como plataforma" },
        {
          type: "p",
          text: "Una extensión empaqueta tipos, funciones, operadores e índices. Se instalan con `CREATE EXTENSION` en cada base. Algunas vienen con PostgreSQL (contrib) y otras se instalan aparte; en servicios gestionados solo puedes usar las de su lista permitida.",
        },
        {
          type: "list",
          items: [
            "**`pg_stat_statements`:** estadísticas agregadas por consulta normalizada. Imprescindible en cualquier servidor de producción; requiere cargarla en `shared_preload_libraries`.",
            "**`pg_trgm`:** similitud por trigramas e índices para `LIKE '%texto%'` e `ILIKE`.",
            "**`btree_gist`:** operadores B-tree en GiST, necesaria para restricciones de exclusión mixtas.",
            "**`postgis`:** tipos y funciones geoespaciales de nivel industrial.",
            "**`pgvector`:** tipo `vector` e índices HNSW e IVFFlat para búsqueda por similitud de embeddings.",
            "**`postgres_fdw`:** consulta tablas de otro servidor PostgreSQL como si fueran locales.",
          ],
        },
        {
          type: "code",
          lang: "sql",
          code: `-- postgresql.conf: shared_preload_libraries = 'pg_stat_statements'
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT left(query, 70) AS consulta, calls,
       round(total_exec_time::numeric, 0) AS total_ms,
       round(mean_exec_time::numeric, 2)  AS media_ms,
       rows
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;

CREATE EXTENSION IF NOT EXISTS vector;
CREATE TABLE documentos (id bigint PRIMARY KEY, contenido text, embedding vector(1536));
CREATE INDEX ON documentos USING hnsw (embedding vector_cosine_ops);
SELECT id FROM documentos ORDER BY embedding <=> $1 LIMIT 5;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Instala extensiones en un esquema dedicado (`CREATE EXTENSION pg_trgm SCHEMA extensiones`) y controla quién puede crearlas. Una extensión ejecuta código dentro del servidor con privilegios elevados: revisa su procedencia y mantenla actualizada con `ALTER EXTENSION ... UPDATE`.",
        },
      ],
      keyTakeaways: [
        "Particiona por RANGE, LIST o HASH; la PK y los UNIQUE deben incluir la clave de partición.",
        "El partition pruning solo ayuda si las consultas filtran por la clave de partición.",
        "Borrar particiones con `DETACH` y `DROP` reemplaza `DELETE` masivos y evita bloat.",
        "`pg_stat_statements` es obligatorio en producción; pg_trgm, PostGIS y pgvector amplían el motor.",
      ],
    },
    // ───────────────────────── En producción ─────────────────────────
    {
      slug: "postgresql-replicacion-y-backups",
      title: "Replicación, alta disponibilidad y backups",
      summary:
        "Replicación física y lógica, réplicas de lectura, slots, pg_dump, pg_basebackup incremental de PostgreSQL 17 y recuperación a un punto en el tiempo.",
      skillId: "postgresql",
      level: "avanzado",
      minutes: 22,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Un servidor de base de datos sin backups probados es un incidente esperando ocurrir. Y un servidor sin réplicas es un punto único de falla. En esta lección ves las piezas que PostgreSQL ofrece para no perder datos y seguir operando cuando un servidor cae, y los errores que más se repiten al usarlas.",
        },
        { type: "h2", text: "Replicación física en streaming" },
        {
          type: "p",
          text: "El primario envía su WAL a una o más **standbys**, que lo reproducen continuamente y quedan como copias exactas a nivel de bloque. Con `hot_standby` (activo por defecto) aceptan consultas de solo lectura, útiles para reportes o para repartir lecturas. Por defecto la replicación es **asíncrona**: el `COMMIT` no espera a la réplica, así que un failover puede perder las últimas transacciones.",
        },
        {
          type: "code",
          lang: "bash",
          code: `# En la futura réplica: copia base + configuración de standby
pg_basebackup -h primario.interno -U replicador -D /var/lib/postgresql/17/main \\
  --wal-method=stream --write-recovery-conf --create-slot --slot=replica_1 --progress`,
        },
        {
          type: "code",
          lang: "sql",
          code: `-- En el primario: estado y retraso de cada réplica
SELECT application_name, state, sync_state,
       pg_wal_lsn_diff(pg_current_wal_lsn(), replay_lsn) AS bytes_de_retraso,
       replay_lag
FROM pg_stat_replication;

-- Replicación síncrona: el COMMIT espera a que al menos 1 réplica confirme
ALTER SYSTEM SET synchronous_standby_names = 'ANY 1 (replica_1, replica_2)';
SELECT pg_reload_conf();`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un **slot de replicación** garantiza que el primario conserve el WAL que la réplica aún no recibió. Si la réplica desaparece, el slot retiene WAL indefinidamente hasta llenar el disco del primario. Configura `max_slot_wal_keep_size` y alerta sobre slots inactivos en `pg_replication_slots`.",
        },
        { type: "h2", text: "Replicación lógica" },
        {
          type: "p",
          text: "La replicación lógica envía cambios a nivel de fila (`INSERT`, `UPDATE`, `DELETE`) mediante **publicaciones** y **suscripciones**. Permite replicar solo algunas tablas, filtrar filas o columnas, replicar entre versiones mayores distintas (base de las actualizaciones con downtime mínimo) y alimentar sistemas de CDC. PostgreSQL 17 añade la sincronización de slots lógicos hacia standbys físicos, para que las suscripciones sobrevivan a un failover, y `pg_createsubscriber` para convertir una réplica física en lógica.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Origen (wal_level = logical)
CREATE PUBLICATION pub_ventas FOR TABLE pedidos, clientes;
-- Destino
CREATE SUBSCRIPTION sub_ventas
  CONNECTION 'host=origen dbname=tienda user=replicador'
  PUBLICATION pub_ventas;`,
        },
        { type: "h2", text: "Alta disponibilidad" },
        {
          type: "p",
          text: "PostgreSQL no trae failover automático integrado. Herramientas como **Patroni** (con etcd o Consul) detectan la caída del primario, promueven la réplica más actualizada y reconfiguran el resto, evitando el temido split-brain con un consenso distribuido. En la nube, los servicios gestionados lo resuelven por ti, pero igual debes conocer su RPO (cuántos datos puedes perder) y RTO (cuánto tardas en volver).",
        },
        { type: "h2", text: "Backups lógicos y físicos" },
        {
          type: "list",
          items: [
            "**`pg_dump` / `pg_restore`:** backup lógico de una base. Portable entre versiones y selectivo, ideal para migraciones o copias de tablas. Lento de restaurar en bases grandes y sin recuperación a un punto en el tiempo.",
            "**`pg_basebackup`:** copia física del clúster completo. En PostgreSQL 17 admite **backups incrementales** con `--incremental` usando el WAL summarizer, y `pg_combinebackup` reconstruye un backup completo a partir de la cadena.",
            "**Archivado de WAL + backup base = PITR:** con `archive_command` o `archive_library` guardas cada segmento de WAL; puedes restaurar el backup base y reproducir WAL hasta un instante exacto, como justo antes de un `DELETE` desastroso.",
            "**Herramientas como pgBackRest o Barman:** automatizan backups completos, diferenciales, compresión, cifrado, retención y verificación.",
          ],
        },
        {
          type: "code",
          lang: "bash",
          code: `# Backup lógico en formato custom, comprimido y restaurable en paralelo
pg_dump -h db -U admin -d tienda -Fc -f tienda_2026-12-01.dump
pg_restore -h db-nuevo -U admin -d tienda -j 4 tienda_2026-12-01.dump

# PostgreSQL 17: backup completo y luego incremental (requiere summarize_wal = on)
pg_basebackup -D /backups/full -c fast
pg_basebackup -D /backups/inc1 --incremental=/backups/full/backup_manifest
pg_combinebackup /backups/full /backups/inc1 -o /restaurar/datos`,
        },
        {
          type: "p",
          text: "Define la estrategia a partir de dos números que el negocio debe aprobar: el **RPO** y el **RTO**. Un RPO de cero exige replicación síncrona; un RPO de minutos se cubre con archivado continuo de WAL. Guarda los backups en otra cuenta o región, con retención inmutable, para que un atacante con acceso al servidor no pueda borrarlos junto con los datos.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Un backup que nunca restauraste es una suposición. Automatiza restauraciones periódicas en un entorno aislado, verifica con `pg_verifybackup` y mide cuánto tarda: ese es tu RTO real.",
        },
      ],
      keyTakeaways: [
        "La replicación física copia el WAL completo; la lógica replica filas por publicación y suscripción.",
        "Asíncrona por defecto: usa `synchronous_standby_names` si no puedes perder transacciones.",
        "Vigila slots inactivos y limita el WAL retenido con `max_slot_wal_keep_size`.",
        "PITR combina un backup base con WAL archivado; PostgreSQL 17 añade backups incrementales.",
        "Prueba restauraciones de forma automática y periódica.",
      ],
    },
    {
      slug: "postgresql-seguridad-roles-rls-y-pooling",
      title: "Seguridad, roles, RLS y connection pooling",
      summary:
        "Roles y privilegios de mínimo privilegio, Row-Level Security multi-tenant, pg_hba.conf, SCRAM, TLS y PgBouncer para operar PostgreSQL seguro.",
      skillId: "postgresql",
      level: "avanzado",
      minutes: 24,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "La mayoría de las filtraciones de datos no explotan un bug del motor: aprovechan una aplicación que se conecta como superusuario, una contraseña débil o un puerto abierto a internet. PostgreSQL tiene un modelo de seguridad muy completo; tu trabajo es usarlo con disciplina y combinarlo con una capa de conexiones que escale.",
        },
        { type: "h2", text: "Roles y privilegios" },
        {
          type: "p",
          text: "En PostgreSQL usuarios y grupos son lo mismo: **roles**. Un rol con `LOGIN` puede conectarse; uno sin `LOGIN` sirve como grupo de permisos. La práctica recomendada es crear roles de grupo por función (lectura, escritura, migraciones) y asignar los usuarios a ellos. La aplicación nunca debe ser dueña de las tablas ni superusuario.",
        },
        {
          type: "code",
          lang: "sql",
          code: `-- Dueño del esquema: solo lo usan las migraciones
CREATE ROLE app_owner NOLOGIN;
CREATE SCHEMA tienda AUTHORIZATION app_owner;

-- Grupos de permisos
CREATE ROLE app_lectura NOLOGIN;
CREATE ROLE app_escritura NOLOGIN IN ROLE app_lectura;
GRANT USAGE ON SCHEMA tienda TO app_lectura;
GRANT SELECT ON ALL TABLES IN SCHEMA tienda TO app_lectura;
GRANT INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA tienda TO app_escritura;

-- Que las tablas futuras hereden los permisos
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA tienda
  GRANT SELECT ON TABLES TO app_lectura;
ALTER DEFAULT PRIVILEGES FOR ROLE app_owner IN SCHEMA tienda
  GRANT INSERT, UPDATE, DELETE ON TABLES TO app_escritura;

-- Usuario de la aplicación
CREATE ROLE api LOGIN PASSWORD 'usa-un-gestor-de-secretos' CONNECTION LIMIT 50;
GRANT app_escritura TO api;`,
        },
        {
          type: "p",
          text: "Desde PostgreSQL 15 el esquema `public` ya no permite crear objetos a cualquiera, cerrando un vector clásico de ataque por `search_path`. PostgreSQL 16 y 17 refinaron además los roles predefinidos: `pg_read_all_data`, `pg_write_all_data`, `pg_monitor` y, nuevo en 17, `pg_maintain` para ejecutar VACUUM, ANALYZE o REINDEX sin ser dueño de las tablas.",
        },
        { type: "h2", text: "Row-Level Security para multi-tenant" },
        {
          type: "p",
          text: "Con **RLS** defines políticas que filtran qué filas puede ver o modificar cada sesión. En aplicaciones SaaS con una base compartida, garantiza que un tenant nunca lea datos de otro aunque una consulta olvide el `WHERE tenant_id = ...`. `USING` filtra las filas existentes (lecturas, UPDATE, DELETE) y `WITH CHECK` valida las filas nuevas o modificadas.",
        },
        {
          type: "code",
          lang: "sql",
          code: `ALTER TABLE tienda.facturas ENABLE ROW LEVEL SECURITY;
ALTER TABLE tienda.facturas FORCE ROW LEVEL SECURITY;  -- aplica también al dueño

CREATE POLICY facturas_por_tenant ON tienda.facturas
  FOR ALL TO app_escritura
  USING (tenant_id = current_setting('app.tenant_id')::bigint)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);

-- En cada transacción de la aplicación:
BEGIN;
SELECT set_config('app.tenant_id', '42', true);  -- true = solo esta transacción
SELECT * FROM tienda.facturas;                    -- solo ve las del tenant 42
COMMIT;`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Los superusuarios y los roles con `BYPASSRLS` ignoran todas las políticas, y el dueño de la tabla también salvo que uses `FORCE ROW LEVEL SECURITY`. Con un pooler en modo transacción, fija el tenant con `set_config(..., true)` dentro de la transacción para que no se filtre a la siguiente sesión que reutilice la conexión.",
        },
        { type: "h2", text: "Autenticación y red" },
        {
          type: "list",
          items: [
            "**`pg_hba.conf`:** define quién se conecta desde dónde y con qué método. Se evalúa de arriba abajo; la primera regla que coincide gana. Nunca uses `trust` fuera de entornos locales.",
            "**SCRAM-SHA-256:** el método de contraseña por defecto y el único aceptable; MD5 está obsoleto.",
            "**TLS:** usa `hostssl` en `pg_hba.conf` para exigir cifrado y `sslmode=verify-full` en los clientes para validar el certificado. PostgreSQL 17 permite negociar TLS directamente con `sslnegotiation=direct`.",
            "**Red:** `listen_addresses` restringido a interfaces internas y firewall; la base nunca debe estar expuesta a internet.",
          ],
        },
        {
          type: "code",
          lang: "text",
          code: `# TYPE    DATABASE  USER   ADDRESS        METHOD
local     all       postgres               peer
hostssl   tienda    api    10.0.0.0/16    scram-sha-256
hostssl   tienda    +app_lectura 10.0.5.0/24 scram-sha-256
host      all       all    0.0.0.0/0      reject`,
          caption: "Extracto de `pg_hba.conf`: solo TLS desde la red interna; todo lo demás se rechaza.",
        },
        { type: "h2", text: "Connection pooling con PgBouncer" },
        {
          type: "p",
          text: "Como cada conexión es un proceso, cien réplicas de una API con un pool de veinte conexiones cada una abrirían dos mil backends. **PgBouncer** se coloca delante y multiplexa miles de clientes sobre pocas conexiones reales. En modo **transaction**, una conexión del servidor se asigna solo durante una transacción, lo que da la mayor eficiencia. Las versiones recientes de PgBouncer soportan sentencias preparadas a nivel de protocolo en este modo, pero siguen sin funcionar los `SET` de sesión, `LISTEN` ni advisory locks de sesión.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Para dimensionar, empieza con un número de conexiones reales cercano a unas pocas veces la cantidad de núcleos del servidor, no a la cantidad de clientes. Más conexiones activas que núcleos solo aumentan la contención.",
        },
        { type: "h2", text: "Otras defensas" },
        {
          type: "p",
          text: "Usa siempre consultas parametrizadas para evitar inyección SQL; en funciones `SECURITY DEFINER` fija `SET search_path` explícito. Activa `log_connections`, considera `pgaudit` para auditoría regulatoria, cifra backups y rota credenciales con un gestor de secretos.",
        },
      ],
      keyTakeaways: [
        "Separa dueño del esquema, grupos de permisos y usuario de la aplicación; nunca uses superusuario.",
        "`ALTER DEFAULT PRIVILEGES` asegura que las tablas nuevas reciban los permisos correctos.",
        "RLS con `USING` y `WITH CHECK` aísla tenants; recuerda `FORCE` y el riesgo de `BYPASSRLS`.",
        "Exige SCRAM y TLS en `pg_hba.conf` y no expongas la base a internet.",
        "PgBouncer en modo transaction multiplexa conexiones; evita estado de sesión.",
      ],
    },
  ],
};

export default track;
