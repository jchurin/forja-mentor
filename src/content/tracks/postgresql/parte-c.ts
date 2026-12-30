import type { Lesson } from "../../types";

/**
 * PostgreSQL: final de "Muchos usuarios a la vez" y "En producción" (lecciones 17–24).
 * Plan: docs/curriculum/postgresql.md
 */
const lessons: Lesson[] = [
  {
    slug: "postgresql-mvcc-y-vacuum",
    title: "MVCC y VACUUM: versiones de filas",
    summary: "Por qué PostgreSQL guarda varias versiones de cada fila, por qué una tabla crece aunque borres datos y qué hace autovacuum.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "Muchos usuarios a la vez",
    objective: "explicar por qué una tabla crece aunque borres filas, qué hace autovacuum y qué errores lo dejan sin poder limpiar.",
    blocks: [
      {
        type: "p",
        text: "Una app de delivery actualiza la posición de cada repartidor cada 5 segundos. La tabla tiene solo 2.000 filas, pero un mes después ocupa varios gigas y las consultas van más lentas. Nadie insertó filas nuevas. Lo que pasó tiene que ver con cómo PostgreSQL deja que muchos lean y escriban a la vez.",
      },
      {
        type: "term",
        term: "MVCC",
        definition: "«control de concurrencia con varias versiones». Cuando cambias una fila, PostgreSQL no la sobrescribe: crea una versión nueva y deja la vieja para quien todavía la esté leyendo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un documento compartido donde nadie borra: cada corrección se escribe en una hoja nueva y la vieja se tacha, pero queda en la carpeta, porque alguien que empezó a leer antes todavía la está usando. Así nadie espera a nadie. El costo: la carpeta se llena de hojas tachadas y alguien tiene que sacarlas.",
      },
      { type: "h2", text: "Cada UPDATE deja una versión vieja" },
      {
        type: "p",
        text: "Un `UPDATE` es, por dentro, «marcar la versión actual como vieja y escribir una nueva». Un `DELETE` solo marca la versión como borrada. Las versiones que ya nadie puede ver se llaman **tuplas muertas**: siguen ocupando lugar en las páginas de la tabla y de sus índices.",
      },
      {
        type: "diagram",
        caption: "Después de dos UPDATE, la fila tiene una versión viva y dos muertas que esperan limpieza.",
        layout: "flow",
        nodes: [
          { label: "Versión 1", sub: "posición A · muerta" },
          { label: "Versión 2", sub: "posición B · muerta" },
          { label: "Versión 3", sub: "posición C · viva", highlight: true },
          { label: "VACUUM", sub: "libera el lugar de las muertas" },
        ],
      },
      {
        type: "check",
        question: "Lees un saldo dentro de una transacción `REPEATABLE READ` y, mientras tanto, otra transacción lo actualiza y confirma. ¿Por qué tu lectura no se bloquea ni cambia?",
        options: [
          "Porque PostgreSQL frena el `UPDATE` de la otra transacción hasta que termines de leer.",
          "Porque tu transacción sigue viendo la versión vieja de la fila, que todavía existe.",
          "Porque el `UPDATE` se guarda solo en memoria y recién llega a la tabla cuando termines.",
        ],
        answer: 1,
        explanation: "Esa es la gracia de MVCC: el `UPDATE` escribe una versión nueva y la vieja sigue ahí para tu transacción. Lectores y escritores no se esperan entre sí.",
      },
      { type: "h2", text: "VACUUM y autovacuum" },
      {
        type: "term",
        term: "VACUUM",
        definition: "el proceso que encuentra las tuplas muertas que ya nadie necesita y marca su espacio como reutilizable. No achica el archivo, pero evita que siga creciendo.",
      },
      {
        type: "p",
        text: "No tienes que correrlo a mano: **autovacuum** lo hace solo cuando una tabla acumula suficientes cambios, y de paso actualiza las estadísticas del planificador. El problema aparece cuando algo le impide limpiar, o cuando una tabla cambia tan rápido que no da abasto.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Tablas con más tuplas muertas y cuándo pasó autovacuum
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 10;`,
      },
      { type: "h2", text: "Lo que no lo deja limpiar" },
      {
        type: "p",
        text: "VACUUM no puede borrar una versión que alguna transacción abierta todavía podría ver. Si una conexión hizo `BEGIN` y quedó abierta durante horas, ninguna versión que haya quedado muerta después de ese momento puede limpiarse, en **ninguna** tabla de la base. El bloat crece en todas partes a la vez.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "El culpable típico es una conexión en estado `idle in transaction`: hizo `BEGIN`, ejecutó algo y se quedó esperando, por ejemplo un script que espera una respuesta de otra API. Configura `idle_in_transaction_session_timeout` para que PostgreSQL corte esas sesiones, y búscalas en `pg_stat_activity`.",
      },
      {
        type: "try",
        prompt: "`pg_stat_user_tables` muestra que `posiciones` tiene 2.000 filas vivas y 3 millones muertas, y `last_autovacuum` es de hace una semana. ¿Qué dos cosas revisarías primero?",
        answer: "Una: si hay transacciones abiertas hace mucho en `pg_stat_activity` (estado `idle in transaction` o `xact_start` muy viejo) que le impiden limpiar. Dos: si autovacuum llega a tiempo para una tabla que cambia tanto; se puede ajustar por tabla para que pase más seguido, por ejemplo con `autovacuum_vacuum_scale_factor` más bajo.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Existe un riesgo más grave si VACUUM no corre por mucho tiempo: los contadores de transacciones de PostgreSQL dan la vuelta (se llama «wraparound»), y para protegerse la base deja de aceptar escrituras. Con autovacuum activo y sin transacciones eternas, no ocurre. Nunca desactives autovacuum.",
      },
      {
        type: "p",
        text: "Si una tabla ya creció mucho y quieres devolver el espacio al disco, `VACUUM FULL` la reescribe, pero la bloquea por completo mientras tanto. La versión 19 agrega `REPACK`, que con `CONCURRENTLY` lo hace sin bloquear lecturas ni escrituras; en versiones anteriores se usa la extensión `pg_repack`.",
      },
      {
        type: "check",
        question: "Un compañero propone desactivar autovacuum en la tabla de posiciones «porque consume recursos». ¿Qué le respondes?",
        options: [
          "Buena idea: así las escrituras van más rápido y la tabla se limpia sola cuando reinicies el servidor.",
          "Mala idea: las tuplas muertas se acumulan, la tabla y los índices crecen y, a la larga, la base puede dejar de aceptar escrituras.",
          "Da igual, porque `DELETE` ya libera el espacio al momento y `UPDATE` reescribe la fila en el mismo lugar.",
        ],
        answer: 1,
        explanation: "Autovacuum es mantenimiento obligatorio en PostgreSQL. Si consume mucho, se ajusta (que pase más seguido, en tandas más chicas), pero no se apaga. Y `DELETE` no libera nada: solo marca versiones como muertas.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "MVCC hace que lectores y escritores no se esperen. Pero dos escritores sobre la misma fila sí tienen que esperar. En la próxima lección vas a ver los bloqueos y cómo cambiar una tabla en producción sin dejar la app colgada.",
      },
    ],
    keyTakeaways: [
      "Con MVCC, cada `UPDATE` crea una versión nueva y la vieja queda como tupla muerta.",
      "Autovacuum limpia las tuplas muertas y actualiza estadísticas: nunca lo desactives.",
      "Una transacción abierta por horas impide limpiar en toda la base.",
      "`VACUUM FULL` bloquea la tabla; para recuperar espacio sin cortes, `REPACK CONCURRENTLY` (19) o `pg_repack`.",
    ],
  },
  {
    slug: "postgresql-bloqueos-y-migraciones-sin-caidas",
    title: "Bloqueos y migraciones sin caídas",
    summary: "Reserva filas con FOR UPDATE, arma colas de trabajo con SKIP LOCKED, evita deadlocks y cambia tablas grandes sin detener la app.",
    skillId: "postgresql",
    level: "avanzado",
    minutes: 9,
    module: "Muchos usuarios a la vez",
    objective: "reservar filas con `FOR UPDATE`, armar una cola con `SKIP LOCKED` y cambiar una tabla grande sin detener la app.",
    blocks: [
      {
        type: "p",
        text: "Quedan 3 entradas para un recital y 50 personas tocan «comprar» a la vez. Si cada compra lee «quedan 3», resta 1 y guarda, venderás muchas más de 3. Otro día, alguien corre `ALTER TABLE` en la tabla de pedidos a las 11 de la mañana y la tienda deja de responder durante dos minutos. Las dos historias son sobre bloqueos.",
      },
      {
        type: "term",
        term: "Bloqueo (lock)",
        definition: "una marca que pone una transacción sobre una fila o una tabla para que otras esperen antes de tocarla. Se libera al hacer `COMMIT` o `ROLLBACK`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el probador de una tienda con la cortina cerrada: mientras alguien está adentro, el siguiente espera en la fila. Si alguien entra y se queda media hora, se forma una cola enorme. Los bloqueos funcionan bien cuando cada uno entra, hace lo suyo y sale rápido.",
      },
      { type: "h2", text: "Reservar filas: FOR UPDATE" },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;
SELECT disponibles FROM funciones WHERE id = 8 FOR UPDATE;  -- bloquea la fila
-- la app verifica que disponibles > 0
UPDATE funciones SET disponibles = disponibles - 1 WHERE id = 8;
INSERT INTO entradas (funcion_id, cliente_id) VALUES (8, 311);
COMMIT;`,
      },
      {
        type: "p",
        text: "`FOR UPDATE` bloquea la fila leída hasta el final de la transacción. La segunda compra que llega se queda esperando en el `SELECT`, y cuando avanza ya ve el número actualizado. Una alternativa más corta: `UPDATE ... SET disponibles = disponibles - 1 WHERE id = 8 AND disponibles > 0 RETURNING disponibles`.",
      },
      {
        type: "check",
        question: "Sin `FOR UPDATE`, dos compras leen `disponibles = 1` a la vez y cada una guarda `disponibles = 0` calculado en la app. ¿Qué pasó?",
        options: [
          "Todo bien: quedó en 0, que es justo lo que tenía que pasar después de vender la última.",
          "Se vendieron dos entradas cuando solo quedaba una: ambas decidieron con un dato viejo.",
          "PostgreSQL detecta el problema y cancela una automáticamente, porque ve dos escrituras iguales.",
        ],
        answer: 1,
        explanation: "Es una carrera clásica: las dos leyeron antes de que la otra escribiera. Con `READ COMMITTED` nada lo impide, salvo bloquear la fila al leer o hacer la resta dentro del propio `UPDATE` con una condición.",
      },
      { type: "h2", text: "Colas de trabajo con SKIP LOCKED" },
      {
        type: "p",
        text: "Si tienes una tabla de tareas pendientes (enviar emails, generar facturas) y varios procesos que las toman, cada uno debe agarrar una distinta sin esperar a los demás. `SKIP LOCKED` salta las filas que otro ya bloqueó.",
      },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;
SELECT id, payload FROM tareas
WHERE estado = 'pendiente'
ORDER BY creado_en
LIMIT 1
FOR UPDATE SKIP LOCKED;
-- procesar la tarea y marcarla como hecha
UPDATE tareas SET estado = 'hecha' WHERE id = $1;
COMMIT;`,
      },
      {
        type: "term",
        term: "Deadlock",
        definition: "dos transacciones que se esperan mutuamente: A bloqueó la fila 1 y quiere la 2; B bloqueó la 2 y quiere la 1. PostgreSQL lo detecta y cancela una de las dos.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Para evitar deadlocks, bloquea las filas siempre en el mismo orden, por ejemplo por `id` ascendente: en una transferencia, primero la cuenta con id menor. Y como con los errores de serialización, tu app debe poder reintentar.",
      },
      { type: "h2", text: "Migraciones sin dejar la app colgada" },
      {
        type: "p",
        text: "Muchos `ALTER TABLE` piden un bloqueo exclusivo sobre la tabla. Lo peligroso no siempre es la duración del cambio: si una consulta larga está usando la tabla, el `ALTER` espera, y **detrás de él** se encolan todas las consultas nuevas. La app se cuelga aunque el cambio en sí tarde un milisegundo.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SET lock_timeout = '3s';  -- si no consigue el bloqueo en 3 s, se rinde

ALTER TABLE pedidos ADD COLUMN canal text;  -- instantáneo
ALTER TABLE pedidos ADD COLUMN pais char(2) NOT NULL DEFAULT 'AR';  -- también instantáneo

-- Restricción en dos pasos: primero sin revisar lo viejo, después validar
ALTER TABLE pedidos ADD CONSTRAINT pedidos_total_ck CHECK (total >= 0) NOT VALID;
ALTER TABLE pedidos VALIDATE CONSTRAINT pedidos_total_ck;`,
      },
      {
        type: "list",
        items: [
          "`lock_timeout`: es mejor que la migración falle y la reintentes a que cuelgue la app.",
          "Agregar una columna, incluso con un `DEFAULT` fijo, no reescribe la tabla en versiones actuales.",
          "`NOT VALID` agrega la regla solo para filas nuevas; `VALIDATE` revisa las viejas sin frenar escrituras.",
          "Los índices, siempre con `CREATE INDEX CONCURRENTLY`.",
        ],
      },
      {
        type: "try",
        prompt: "Necesitas cambiar la columna `pedidos.total` de `integer` a `numeric(12, 2)` en una tabla de 200 millones de filas. Un `ALTER COLUMN ... TYPE` la reescribiría entera con la tabla bloqueada. ¿Cómo lo harías por pasos?",
        answer: "Agregar una columna nueva `total_nuevo numeric(12, 2)`; hacer que la app escriba en ambas; copiar los datos viejos en tandas chicas (por rangos de `id`); cambiar la app para leer la nueva; y al final borrar la vieja. Es más trabajo, pero ningún paso bloquea la tabla por mucho tiempo.",
      },
      {
        type: "check",
        question: "Ejecutas `ALTER TABLE pedidos ADD COLUMN canal text;`, que debería ser instantáneo, y la tienda deja de responder un minuto. ¿Qué es lo más probable?",
        options: [
          "Que agregar una columna reescribe toda la tabla, y con muchos pedidos eso tarda alrededor de un minuto.",
          "Que había una consulta larga sobre `pedidos`: el `ALTER` esperó su bloqueo y las consultas nuevas se encolaron detrás.",
          "Que el disco se llenó al agregar la columna y PostgreSQL pausó las escrituras hasta liberar espacio.",
        ],
        answer: 1,
        explanation: "El `ALTER` necesita un bloqueo exclusivo un instante, pero mientras lo espera bloquea a todos los que llegan después. Con `lock_timeout` se habría rendido a los pocos segundos sin colgar la tienda.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cómo se comporta PostgreSQL con muchos usuarios a la vez. Empieza la parte de producción, y lo primero es la seguridad: quién puede conectarse y qué puede hacer cada uno.",
      },
    ],
    keyTakeaways: [
      "`SELECT ... FOR UPDATE` bloquea filas hasta el final de la transacción y evita decidir con datos viejos.",
      "`FOR UPDATE SKIP LOCKED` permite que varios procesos tomen tareas distintas de una cola.",
      "Bloquea siempre en el mismo orden para evitar deadlocks, y reintenta si ocurren.",
      "En migraciones: `lock_timeout`, `NOT VALID` + `VALIDATE` y cambios grandes por pasos.",
    ],
  },
  // ─────────────────────────────── En producción ───────────────────────────────
  {
    slug: "postgresql-roles-permisos-y-acceso",
    title: "Roles, permisos y quién puede conectarse",
    summary: "Crea un rol para tu app con solo los permisos que necesita, separa al dueño del esquema y cierra el acceso por red con TLS y SCRAM.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "crear un rol para tu app con solo los permisos que necesita y restringir desde dónde y cómo se conecta.",
    blocks: [
      {
        type: "p",
        text: "Tu API se conecta a la base con el usuario `postgres`, el administrador. Un día alguien encuentra una inyección SQL en un formulario y, con ese usuario, puede borrar todas las tablas, leer otras bases o crear usuarios nuevos. Si la app hubiera usado un usuario que solo puede leer y escribir pedidos, el daño habría sido mucho menor.",
      },
      {
        type: "term",
        term: "Rol",
        definition: "en PostgreSQL, usuarios y grupos son lo mismo: roles. Un rol que puede iniciar sesión es un usuario; uno que no, funciona como grupo de permisos que otros heredan.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como las llaves de un edificio. El encargado tiene la llave maestra; el repartidor, una tarjeta que solo abre la recepción. Si alguien le roba la tarjeta al repartidor, no entra a las oficinas. Tu app es el repartidor: no le des la llave maestra.",
      },
      { type: "h2", text: "Un rol para cada función" },
      {
        type: "code",
        lang: "sql",
        code: `-- Dueño de las tablas: las crea en las migraciones, la app no lo usa
CREATE ROLE tienda_owner LOGIN PASSWORD '...';
CREATE SCHEMA tienda AUTHORIZATION tienda_owner;

-- Usuario de la app: puede leer y escribir datos, no cambiar tablas
CREATE ROLE app_api LOGIN PASSWORD '...';
GRANT USAGE ON SCHEMA tienda TO app_api;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA tienda TO app_api;

-- Que las tablas futuras también le den esos permisos
ALTER DEFAULT PRIVILEGES FOR ROLE tienda_owner IN SCHEMA tienda
  GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO app_api;`,
      },
      {
        type: "list",
        items: [
          "`GRANT USAGE ON SCHEMA`: deja entrar al esquema; sin esto, no ve nada adentro.",
          "`GRANT ... ON ALL TABLES`: da permisos sobre las tablas que existen hoy.",
          "`ALTER DEFAULT PRIVILEGES`: hace lo mismo con las tablas que `tienda_owner` cree en el futuro.",
        ],
      },
      {
        type: "check",
        question: "Agregaste una tabla nueva `cupones` en una migración y la app falla con `permission denied for table cupones`, aunque ayer hiciste `GRANT ... ON ALL TABLES`. ¿Por qué?",
        options: [
          "`ON ALL TABLES` solo afecta a las tablas que existían cuando lo ejecutaste; faltaba `ALTER DEFAULT PRIVILEGES`.",
          "Porque `cupones` es un nombre reservado y hay que escribirlo entre comillas dobles en cada consulta.",
          "Porque hay que reiniciar el servidor después de cada `GRANT` para que los permisos se apliquen a todo.",
        ],
        answer: 0,
        explanation: "Es el error de permisos más común. `GRANT ON ALL TABLES` es una foto del momento. `ALTER DEFAULT PRIVILEGES` define qué permisos recibe cada tabla nueva creada por ese dueño.",
      },
      { type: "h2", text: "Quién puede conectarse y cómo" },
      {
        type: "p",
        text: "Tener contraseña no alcanza: también importa desde dónde se conecta cada rol y si la conexión va cifrada. En un servidor propio, eso se define en el archivo `pg_hba.conf`, que PostgreSQL lee de arriba abajo; la primera regla que coincide gana.",
      },
      {
        type: "code",
        lang: "text",
        code: `# TIPO     BASE    ROL       ORIGEN          MÉTODO
hostssl    tienda  app_api   10.0.0.0/16     scram-sha-256
host       all     all       0.0.0.0/0       reject`,
        caption: "La app entra solo desde la red interna, cifrada y con SCRAM; todo lo demás se rechaza.",
      },
      {
        type: "term",
        term: "SCRAM-SHA-256",
        definition: "el método recomendado para verificar contraseñas en PostgreSQL. El método viejo, `md5`, está obsoleto desde la versión 18 y se va a eliminar.",
      },
      {
        type: "compare",
        caption: "Configuración insegura frente a segura",
        columns: ["Insegura", "Segura"],
        rows: [
          { label: "Usuario de la app", values: ["`postgres` (superusuario)", "Un rol con solo los permisos que usa"] },
          { label: "Red", values: ["Puerto 5432 abierto a internet", "Solo desde la red interna o un túnel"] },
          { label: "Cifrado", values: ["Conexión sin TLS", "`hostssl` y `sslmode=verify-full` en el cliente"] },
          { label: "Contraseñas", values: ["`md5` o `trust`", "`scram-sha-256` y rotación periódica"] },
        ],
      },
      {
        type: "check",
        question: "Con el `pg_hba.conf` de arriba, un desarrollador intenta conectarse como `app_api` desde el wifi de su casa, fuera de la red `10.0.0.0/16`. ¿Qué pasa?",
        options: [
          "Entra, porque la contraseña es correcta y `pg_hba.conf` solo se revisa para los superusuarios.",
          "Lo rechaza: la primera regla no coincide por el origen, y la siguiente rechaza todo lo demás.",
          "Entra, pero sin cifrado, porque las conexiones de afuera usan la regla por defecto.",
        ],
        answer: 1,
        explanation: "Las reglas se leen de arriba abajo. La de `app_api` exige origen en la red interna; como no coincide, sigue la última, que rechaza cualquier otro origen. La contraseña ni se llega a verificar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Hay bots que recorren internet buscando el puerto 5432 abierto y prueban contraseñas comunes todo el día. Una base expuesta con una contraseña débil es cuestión de horas. En la nube, la base va en una red privada y solo la app puede alcanzarla.",
      },
      {
        type: "try",
        prompt: "El equipo de datos necesita consultar la base de producción para reportes. Diseña su acceso: ¿qué rol crearías y qué permisos le darías?",
        answer: "Un rol `analistas` sin login, con `USAGE` en el esquema y solo `SELECT` en las tablas (más `ALTER DEFAULT PRIVILEGES` para las nuevas). Cada analista tiene su propio rol con login que hereda de `analistas` (`GRANT analistas TO maria;`). Ideal: que se conecten a una réplica de lectura, no al servidor principal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los permisos dicen qué **tablas** puede tocar cada rol. Pero en una app con muchos clientes, como un SaaS, necesitas algo más fino: que cada cliente vea solo **sus filas**. Eso es Row-Level Security.",
      },
    ],
    keyTakeaways: [
      "Usuarios y grupos son roles; la app usa un rol con los permisos mínimos, nunca `postgres`.",
      "Separa el dueño de las tablas (migraciones) del usuario de la app.",
      "`ALTER DEFAULT PRIVILEGES` da permisos a las tablas que se creen en el futuro.",
      "Conexiones solo desde la red interna, cifradas con TLS y con `scram-sha-256`.",
    ],
  },
  {
    slug: "postgresql-row-level-security",
    title: "Row-Level Security: cada cliente ve lo suyo",
    summary: "Aísla los datos de cada cliente de un SaaS con políticas de Row-Level Security que se aplican aunque una consulta olvide filtrar.",
    skillId: "postgresql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "aislar los datos de cada cliente de un SaaS con políticas de Row-Level Security que la base aplica en cada consulta.",
    blocks: [
      {
        type: "p",
        text: "Haces un sistema de facturación que usan 300 empresas. Todas sus facturas están en la misma tabla, separadas por una columna `tenant_id`. Cada consulta de la app debe filtrar `WHERE tenant_id = ...`. Basta con que un desarrollador lo olvide en un endpoint para que una empresa vea las facturas de otra.",
      },
      {
        type: "term",
        term: "Tenant",
        definition: "cada cliente de un sistema compartido, como cada empresa que usa tu SaaS. «Multi-tenant» significa que todos comparten la misma base, separados por una columna.",
      },
      {
        type: "term",
        term: "Row-Level Security (RLS)",
        definition: "seguridad a nivel de fila: reglas, llamadas políticas, que PostgreSQL agrega automáticamente a cada consulta para decidir qué filas puede ver o cambiar quien la ejecuta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un edificio de departamentos con ascensor inteligente: tu tarjeta solo marca tu piso. Aunque aprietes otro botón, no te lleva. Con RLS, aunque la consulta pida «todas las facturas», la base solo devuelve las de tu empresa.",
      },
      { type: "h2", text: "Activar RLS y escribir la política" },
      {
        type: "code",
        lang: "sql",
        code: `ALTER TABLE proyectos ENABLE ROW LEVEL SECURITY;
ALTER TABLE proyectos FORCE ROW LEVEL SECURITY;  -- también para el dueño

CREATE POLICY proyectos_por_tenant ON proyectos
  FOR ALL
  TO app_api
  USING (tenant_id = current_setting('app.tenant_id')::bigint)
  WITH CHECK (tenant_id = current_setting('app.tenant_id')::bigint);`,
      },
      {
        type: "list",
        items: [
          "`ENABLE ROW LEVEL SECURITY`: desde ahora, sin una política que lo permita, no se ve ninguna fila.",
          "`FORCE`: aplica las políticas también al dueño de la tabla, que de otro modo las saltea.",
          "`FOR ALL TO app_api`: la política vale para leer, insertar, actualizar y borrar, solo para ese rol.",
          "`USING`: filtra las filas existentes. `WITH CHECK`: valida las filas que se escriben.",
        ],
      },
      {
        type: "check",
        question: "Con la política de arriba, la app atiende a la empresa 42 e intenta insertar un proyecto con `tenant_id = 7`. ¿Qué pasa?",
        options: [
          "Se guarda: RLS solo filtra lo que se lee, así que la fila queda oculta pero existe.",
          "PostgreSQL rechaza el `INSERT`: la fila nueva no cumple el `WITH CHECK`.",
          "Se guarda, pero PostgreSQL le cambia el `tenant_id` a 42 para que cumpla la política.",
        ],
        answer: 1,
        explanation: "`WITH CHECK` valida cada fila que se escribe. Una fila de otro tenant no cumple la condición y la base devuelve `new row violates row-level security policy`. Así nadie puede meter ni mover datos a otra empresa.",
      },
      { type: "h2", text: "¿Cómo sabe la base quién está consultando?" },
      {
        type: "p",
        text: "La app se conecta siempre con el mismo rol (`app_api`), así que la base necesita otro dato: el tenant de esta petición. La forma habitual es guardarlo en una variable de configuración propia, como `app.tenant_id`, al empezar cada transacción. `current_setting` la lee dentro de la política.",
      },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;
SELECT set_config('app.tenant_id', '42', true);  -- true: solo dura esta transacción
SELECT * FROM proyectos;   -- devuelve solo los del tenant 42, sin WHERE
COMMIT;`,
      },
      {
        type: "diagram",
        caption: "En cada petición, la app fija el tenant y la política filtra sola.",
        layout: "flow",
        nodes: [
          { label: "Petición HTTP", sub: "usuario de la empresa 42" },
          { label: "BEGIN + set_config", sub: "app.tenant_id = 42" },
          { label: "SELECT * FROM proyectos", sub: "sin WHERE" },
          { label: "Política RLS", sub: "agrega tenant_id = 42", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Los superusuarios y los roles con el atributo `BYPASSRLS` ignoran todas las políticas. Si la app se conecta con uno de ellos, RLS no hace nada y no te avisa. Además, usa siempre el tercer argumento `true` en `set_config`: si la variable dura toda la sesión, un pool de conexiones puede pasarle el tenant de una petición a la siguiente.",
      },
      {
        type: "try",
        prompt: "Además de RLS, ¿qué permisos le darías a `app_api` sobre la tabla `proyectos`? Piensa qué necesita la app y qué no.",
        answer: "Exactamente `GRANT SELECT, INSERT, UPDATE, DELETE ON proyectos TO app_api;`. Nada de `TRUNCATE`, que borra todo saltándose RLS, ni de ser dueño de la tabla o poder modificarla. RLS decide qué filas; los permisos, qué operaciones.",
      },
      {
        type: "check",
        question: "Activaste RLS en `facturas`, pero un endpoint que olvidó el `WHERE tenant_id` sigue devolviendo facturas de todas las empresas. ¿Qué es lo más probable?",
        options: [
          "Que la app se conecta con un rol dueño de la tabla sin `FORCE`, o con uno que tiene `BYPASSRLS` o es superusuario.",
          "Que RLS solo funciona con tablas chicas; en tablas grandes PostgreSQL lo ignora para no frenar las consultas.",
          "Que hay que reiniciar el servidor para activar las políticas, porque se leen solo al arrancar.",
        ],
        answer: 0,
        explanation: "Los dueños de la tabla (sin `FORCE`), los superusuarios y los roles con `BYPASSRLS` no pasan por las políticas. Por eso la app debe usar un rol común, sin esos atributos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Viste que el tenant se fija por transacción para convivir con el pool de conexiones. En la próxima lección vas a ver qué es ese pool, por qué casi todas las apps en producción lo necesitan y qué cambia al poner PgBouncer en el medio.",
      },
    ],
    keyTakeaways: [
      "RLS agrega filtros automáticos a cada consulta: protege aunque alguien olvide el `WHERE`.",
      "`ENABLE` y `FORCE` activan RLS, incluso para el dueño de la tabla.",
      "`USING` filtra lo que se lee; `WITH CHECK` valida lo que se escribe.",
      "Fija el tenant por transacción con `set_config(..., true)` y nunca uses un rol con `BYPASSRLS`.",
    ],
    practice: ["postgresql-rls-multi-tenant"],
  },
  {
    slug: "postgresql-conexiones-y-pgbouncer",
    title: "Conexiones y pooling con PgBouncer",
    summary: "Por qué tu app necesita un pool de conexiones, cómo dimensionarlo y qué cambia cuando pones PgBouncer entre la app y PostgreSQL.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 7,
    module: "En producción",
    objective: "dimensionar el pool de conexiones de una app y saber qué funciones de sesión dejan de servir con PgBouncer en modo transacción.",
    blocks: [
      {
        type: "p",
        text: "Tu API corre en la nube y, en un día de ofertas, la plataforma la multiplica de 4 a 40 copias para atender a todos. Cada una abre su pool de 10 conexiones: 400 procesos en PostgreSQL. La base no se queda sin CPU por las consultas, sino por tener tantos procesos compitiendo. Y si la app no usara pool, abriría una conexión nueva por cada petición, lo que es todavía peor.",
      },
      {
        type: "term",
        term: "Pool de conexiones",
        definition: "un grupo de conexiones que se abren una vez y se reutilizan. Cada petición toma una prestada, la usa y la devuelve, en lugar de abrir y cerrar una nueva.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como los carritos de un supermercado: no se fabrica uno por cada cliente, se toman de la fila y se devuelven. Si hay pocos, se espera un poco en la entrada; si hay demasiados, ocupan el pasillo y nadie se mueve.",
      },
      { type: "h2", text: "Más conexiones no es más rápido" },
      {
        type: "p",
        text: "Recuerda que cada conexión es un proceso. Un servidor con 8 núcleos solo ejecuta unas pocas consultas de verdad al mismo tiempo; si tiene 400 activas, pasa el tiempo alternando entre ellas. Lo habitual es apuntar a pocas conexiones activas, del orden de unas pocas veces los núcleos, y medir.",
      },
      {
        type: "check",
        question: "Las consultas van lentas en hora pico y alguien propone subir `max_connections` de 100 a 1.000. ¿Qué pasa probablemente?",
        options: [
          "Todo se acelera, porque entran más consultas a la vez y ninguna tiene que esperar su turno en la cola.",
          "Más procesos compiten por la misma CPU y memoria: la base puede ir más lenta, no más rápida.",
          "No cambia nada, porque PostgreSQL ignora `max_connections` cuando hay CPU libre.",
        ],
        answer: 1,
        explanation: "Si el cuello de botella es la base, más conexiones simultáneas solo aumentan la competencia. Conviene limitar las conexiones y dejar que las peticiones esperen un instante en el pool.",
      },
      { type: "h2", text: "PgBouncer: un pool para todos" },
      {
        type: "term",
        term: "PgBouncer",
        definition: "un programa liviano que se pone entre tus apps y PostgreSQL. Recibe miles de conexiones de clientes y las reparte sobre unas pocas conexiones reales a la base.",
      },
      {
        type: "diagram",
        caption: "Cientos de conexiones de las apps se convierten en unas pocas conexiones reales a PostgreSQL.",
        layout: "flow",
        nodes: [
          { label: "40 copias de la API", sub: "400 conexiones" },
          { label: "PgBouncer", sub: "modo transaction", highlight: true },
          { label: "PostgreSQL", sub: "20 conexiones reales" },
        ],
      },
      {
        type: "p",
        text: "En **modo transaction**, PgBouncer le presta una conexión real a un cliente solo mientras dura una transacción; al hacer `COMMIT`, se la da a otro. Es el modo más eficiente, y muchos servicios gestionados lo ofrecen ya armado, a veces en otro puerto (como 6543).",
      },
      {
        type: "compare",
        caption: "Qué funciona a través de PgBouncer en modo transaction",
        columns: ["Funciona", "Cuidado"],
        rows: [
          { label: "Consultas y transacciones normales", values: ["Sí", "—"] },
          { label: "`SET` de sesión, `set_config(..., false)`", values: ["No", "Usa `SET LOCAL` o `set_config(..., true)`"] },
          { label: "`LISTEN` / `NOTIFY`, advisory locks de sesión", values: ["No", "Conexión directa para esos casos"] },
          { label: "Sentencias preparadas", values: ["En versiones recientes, sí", "Revisa la versión y la configuración"] },
        ],
      },
      {
        type: "check",
        question: "Tu app usa `LISTEN pedidos_nuevos` para enterarse al instante de cada pedido. La conectas a PgBouncer en modo transaction y deja de recibir avisos. ¿Por qué?",
        options: [
          "Porque PgBouncer borra los avisos por seguridad, ya que podrían filtrar datos entre clientes distintos.",
          "Porque `LISTEN` queda atado a una conexión real, y PgBouncer la presta a otros clientes al terminar cada transacción.",
          "Porque `LISTEN` solo funciona con `SERIALIZABLE`, y en modo transaction PgBouncer usa `READ COMMITTED`.",
        ],
        answer: 1,
        explanation: "`LISTEN` es estado de sesión: necesita la misma conexión real todo el tiempo. En modo transaction, esa conexión cambia de dueño. Para estos casos se usa una conexión directa a PostgreSQL.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las migraciones suelen necesitar una conexión directa: crean índices con `CONCURRENTLY`, usan `SET` o tardan minutos. Muchos equipos tienen dos cadenas de conexión: una a través del pooler para la app y otra directa para migraciones.",
      },
      {
        type: "try",
        prompt: "Tu app usa `SET search_path = tenant_42` al recibir cada petición y la conectaste a PgBouncer en modo transaction. Empiezan a aparecer datos mezclados entre tenants. ¿Qué pasó y cómo lo arreglas?",
        answer: "El `SET` quedó pegado a la conexión real, que PgBouncer después prestó a otra petición: esa petición vio el esquema de otro tenant. Se arregla con `SET LOCAL` dentro de la transacción (dura solo hasta el `COMMIT`) o fijando el valor en cada consulta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu base ya es rápida y segura. Falta lo que nadie quiere necesitar pero todos necesitan alguna vez: los backups, y cómo volver a como estaba todo a las 14:32 antes de que alguien borrara una tabla.",
      },
    ],
    keyTakeaways: [
      "Un pool reutiliza conexiones; más conexiones simultáneas no hacen la base más rápida.",
      "PgBouncer reparte miles de conexiones de clientes sobre pocas conexiones reales.",
      "En modo transaction no sirve el estado de sesión: usa `SET LOCAL` y `set_config(..., true)`.",
      "Para migraciones, una conexión directa, sin pasar por el pooler.",
    ],
  },
  {
    slug: "postgresql-backups-y-replicas",
    title: "Backups, réplicas y recuperación",
    summary: "pg_dump o backup físico, recuperación a un minuto exacto (PITR), réplicas de lectura y por qué un backup sin probar no es un backup.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "elegir entre `pg_dump` y un backup físico, explicar la recuperación a un punto en el tiempo y para qué sirve una réplica.",
    blocks: [
      {
        type: "p",
        text: "Son las 14:35. A las 14:32 alguien ejecutó `DELETE FROM pedidos` sin `WHERE` en producción. El último backup es de anoche a las 3:00. Si solo tienes ese, pierdes once horas de pedidos. Si tienes el backup correcto, puedes volver a las 14:31:59. La diferencia está en qué tipo de backup elegiste.",
      },
      {
        type: "term",
        term: "Backup lógico (pg_dump)",
        definition: "un archivo con las instrucciones SQL o los datos para recrear una base: tablas, filas, índices. Es portable entre versiones, pero es una foto de un momento.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Un `pg_dump` es una foto de la casa: muestra cómo estaba a esa hora. Un backup físico con WAL es la foto más la grabación de la cámara de seguridad: puedes avanzar el video hasta el segundo exacto antes de que se cayera el jarrón.",
      },
      { type: "h2", text: "pg_dump: simple y portable" },
      {
        type: "code",
        lang: "bash",
        code: `# Copia de la base "tienda" en formato propio, comprimido
pg_dump -Fc -d "$DATABASE_URL" -f tienda.dump

# Restaurarla en otra base (por ejemplo, para probar)
pg_restore -d "$DATABASE_URL_PRUEBA" --no-owner tienda.dump`,
      },
      {
        type: "p",
        text: "`pg_dump` no detiene la base: lee una foto consistente mientras la app sigue funcionando. Es ideal para bases chicas o medianas, para copiar datos a otro entorno y para pasar de una versión de PostgreSQL a otra. En bases muy grandes, crear y restaurar el archivo puede tardar horas.",
      },
      {
        type: "check",
        question: "Tu única protección es un `pg_dump` diario a las 3:00. A las 18:00 se corrompe el disco. ¿Cuánto pierdes?",
        options: [
          "Nada: `pg_dump` sigue guardando los cambios en tiempo real después de la copia.",
          "Todo lo que pasó desde las 3:00: quince horas de datos.",
          "Solo la última transacción, la que estaba en curso.",
        ],
        answer: 1,
        explanation: "Un `pg_dump` es una foto. Todo lo posterior se pierde. Para perder minutos o segundos necesitas backups físicos con archivo de WAL, o un servicio gestionado que los haga.",
      },
      { type: "h2", text: "Backup físico + WAL: volver a un minuto exacto" },
      {
        type: "term",
        term: "PITR",
        definition: "recuperación a un punto en el tiempo: restaurar una copia física de los archivos y aplicarle el WAL guardado hasta el momento exacto que elijas.",
      },
      {
        type: "p",
        text: "¿Recuerdas el WAL, el registro de cada cambio? Si guardas una copia de los archivos de la base (con `pg_basebackup` o herramientas como pgBackRest) y además archivas cada segmento de WAL, puedes reconstruir la base en cualquier segundo entre la copia y ahora.",
      },
      {
        type: "diagram",
        caption: "Para volver a las 14:31:59 se restaura la copia de las 3:00 y se reaplica el WAL hasta ese segundo.",
        layout: "flow",
        nodes: [
          { label: "Copia física", sub: "3:00" },
          { label: "WAL archivado", sub: "3:00 → 14:31:59", highlight: true },
          { label: "Base recuperada", sub: "justo antes del DELETE" },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "En servicios gestionados (Amazon RDS, Google Cloud SQL, Azure, Neon, Supabase y otros) el PITR suele venir activado: eliges fecha y hora y te crean una base nueva en ese estado. Revisa cuántos días de historial guarda tu plan.",
      },
      { type: "h2", text: "Réplicas: otra copia, siempre al día" },
      {
        type: "p",
        text: "Una **réplica** es otro servidor que recibe el WAL del principal y lo aplica continuamente. Sirve para dos cosas: tomar el lugar del principal si este se cae y atender consultas de solo lectura, como reportes. Puede ir unos milisegundos atrasada, así que no leas de ella algo que acabas de escribir.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Una réplica **no** es un backup: si alguien hace `DELETE FROM pedidos`, la réplica lo copia en milisegundos. Las réplicas te protegen de una máquina que muere; los backups, de los errores humanos.",
      },
      {
        type: "try",
        prompt: "Un backup que nunca restauraste, ¿cómo sabes que sirve? Diseña una rutina simple para comprobarlo.",
        answer: "Restaurarlo de forma periódica (por ejemplo, cada semana o cada mes) en un servidor aparte, correr unas consultas de control (cantidad de filas, último pedido) y medir cuánto tardó. Si nadie lo restauró nunca, no sabes si funciona ni cuánto tardarías en una emergencia.",
      },
      {
        type: "check",
        question: "¿Qué combinación protege mejor una base de producción?",
        options: [
          "Solo una réplica en otra zona, que copia todo al instante y reemplaza a los backups.",
          "Backups físicos con WAL archivado (PITR) más una réplica, y restauraciones de prueba periódicas.",
          "Un `pg_dump` semanal guardado en el mismo servidor, para restaurarlo rápido sin copiar archivos.",
        ],
        answer: 1,
        explanation: "PITR cubre los errores humanos, la réplica cubre la caída de una máquina y las pruebas confirman que todo funciona. Un backup en el mismo servidor se pierde junto con él.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las tablas que nunca dejan de crecer, como eventos o logs, se vuelven difíciles de mantener y de respaldar. La próxima lección muestra cómo partirlas en pedazos manejables.",
      },
    ],
    keyTakeaways: [
      "`pg_dump` es una foto portable: simple, pero pierdes todo lo posterior.",
      "Backup físico + WAL archivado permite PITR: volver a un segundo exacto.",
      "Una réplica protege de la caída de una máquina, no de un `DELETE` equivocado.",
      "Un backup que nunca restauraste no es un backup: prueba la restauración seguido.",
    ],
  },
  {
    slug: "postgresql-particionamiento-de-tablas-grandes",
    title: "Particionamiento de tablas grandes",
    summary: "Parte una tabla enorme por fecha, deja que PostgreSQL lea solo las particiones necesarias y borra meses viejos en un segundo.",
    skillId: "postgresql",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "partir una tabla por rango de fechas y borrar meses viejos sin un `DELETE` masivo.",
    blocks: [
      {
        type: "p",
        text: "Una app de pagos guarda cada evento en `eventos`: ya son 3.000 millones de filas. Por regla interna se guardan 12 meses, así que cada mes alguien corre un `DELETE` de 250 millones de filas. Tarda horas, genera montañas de WAL, deja la tabla llena de tuplas muertas y autovacuum no da abasto.",
      },
      {
        type: "term",
        term: "Particionamiento",
        definition: "dividir una tabla grande en tablas más chicas (particiones), por ejemplo una por mes, que PostgreSQL sigue mostrando como una sola tabla.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como guardar los comprobantes en una caja por mes en lugar de una caja gigante. Para buscar algo de marzo abres solo la caja de marzo, y para descartar el año pasado tiras doce cajas enteras sin revisar comprobante por comprobante.",
      },
      { type: "h2", text: "Crear una tabla particionada" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE eventos (
  id         bigint GENERATED ALWAYS AS IDENTITY,
  ocurrio_en timestamptz NOT NULL,
  tipo       text NOT NULL,
  datos      jsonb,
  PRIMARY KEY (id, ocurrio_en)
) PARTITION BY RANGE (ocurrio_en);

CREATE TABLE eventos_2026_12 PARTITION OF eventos
  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');`,
      },
      {
        type: "p",
        text: "`PARTITION BY RANGE (ocurrio_en)` dice que las filas se reparten por fecha. Cada partición cubre un rango: el inicio incluido y el fin excluido, como los rangos `[)` que ya viste. Insertas en `eventos` y PostgreSQL manda cada fila a su partición.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La clave primaria y los `UNIQUE` de una tabla particionada tienen que incluir la columna de partición. Por eso la clave es `(id, ocurrio_en)` y no solo `id`. Además, si llega una fila sin partición que la reciba, el `INSERT` falla: crea las particiones por adelantado (hay herramientas como `pg_partman` que lo automatizan).",
      },
      {
        type: "check",
        question: "Intentas crear la tabla `eventos` particionada por `ocurrio_en` con `PRIMARY KEY (id)`. ¿Qué pasa?",
        options: [
          "Funciona igual que en una tabla normal, porque cada partición tiene su propio índice.",
          "Da error: la clave primaria debe incluir la columna de partición.",
          "Funciona, pero los ids se repiten en cada partición y hay que controlarlos desde la app.",
        ],
        answer: 1,
        explanation: "Cada partición controla su propia unicidad. Para garantizarla en toda la tabla, PostgreSQL exige que la columna de partición forme parte de la clave.",
      },
      { type: "h2", text: "Lo que ganas" },
      {
        type: "term",
        term: "Partition pruning",
        definition: "cuando la consulta filtra por la columna de partición, PostgreSQL descarta las particiones que no pueden tener resultados y lee solo las necesarias.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Solo lee la partición de diciembre
SELECT count(*) FROM eventos
WHERE ocurrio_en >= '2026-12-01' AND ocurrio_en < '2026-12-15';

-- Borrar un mes entero: instantáneo y sin tuplas muertas
ALTER TABLE eventos DETACH PARTITION eventos_2025_12;
DROP TABLE eventos_2025_12;`,
      },
      {
        type: "compare",
        caption: "Borrar un mes viejo de datos",
        columns: ["DELETE masivo", "DETACH + DROP de la partición"],
        rows: [
          { label: "Duración", values: ["Horas", "Un instante"] },
          { label: "WAL generado", values: ["Muchísimo", "Casi nada"] },
          { label: "Tuplas muertas", values: ["Millones, para VACUUM", "Ninguna: el archivo se borra"] },
        ],
      },
      {
        type: "try",
        prompt: "Tu equipo quiere particionar la tabla `clientes` (200.000 filas) por país «para que sea más rápida». La mayoría de las consultas buscan un cliente por `id`. ¿Lo recomendarías?",
        answer: "No. 200.000 filas es una tabla chica para PostgreSQL y las búsquedas por `id` ya son instantáneas con la clave primaria. Peor: como no filtran por país, PostgreSQL tendría que mirar todas las particiones. Particionar sirve en tablas enormes, cuando las consultas filtran por la columna de partición y hay datos que se descartan por bloques.",
      },
      {
        type: "check",
        question: "Una consulta sobre `eventos` filtra solo por `tipo = 'pago'`, sin fecha. ¿Cuántas particiones lee?",
        options: [
          "Solo la del mes actual, porque PostgreSQL supone que buscas los eventos más recientes.",
          "Todas, porque sin filtrar por la columna de partición no puede descartar ninguna.",
          "Ninguna: da error, porque en tablas particionadas siempre hay que filtrar por fecha.",
        ],
        answer: 1,
        explanation: "El pruning necesita una condición sobre la columna de partición. Sin fecha, PostgreSQL revisa cada partición. Por eso la columna se elige pensando en cómo se consulta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Llegaste a la última lección: cómo trabajar con PostgreSQL en un equipo real, con tests que corren contra una base de verdad, migraciones versionadas y la lista de errores que conviene no repetir.",
      },
    ],
    keyTakeaways: [
      "Particionar divide una tabla enorme en tablas más chicas que se ven como una sola.",
      "La clave primaria debe incluir la columna de partición.",
      "Si la consulta filtra por esa columna, PostgreSQL lee solo las particiones necesarias.",
      "Borrar datos viejos con `DETACH` + `DROP` reemplaza `DELETE` masivos y evita bloat.",
    ],
  },
  {
    slug: "postgresql-tests-migraciones-y-errores-comunes",
    title: "Trabajar en equipo: tests, migraciones y errores comunes",
    summary: "Prueba tu SQL contra un PostgreSQL real, versiona los cambios de esquema con migraciones y evita los errores más comunes en producción.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "En producción",
    objective: "probar tu código contra un PostgreSQL real, versionar los cambios de esquema y revisar una lista de errores típicos antes de salir a producción.",
    blocks: [
      {
        type: "p",
        text: "En tu compu todo funciona. Los tests pasan porque usan SQLite «para ir más rápido». En producción, una consulta con `jsonb` explota, una migración que alguien corrió a mano en staging nunca se corrió en producción, y un endpoint arma el SQL pegando texto del usuario. Ninguno es un problema de PostgreSQL: son problemas de cómo trabaja el equipo.",
      },
      { type: "h2", text: "Tests contra un PostgreSQL de verdad" },
      {
        type: "p",
        text: "Si tu app usa `jsonb`, `ON CONFLICT`, RLS o rangos, solo PostgreSQL puede probarlos. Lo habitual hoy es levantar un PostgreSQL real en Docker para los tests, de la misma versión que producción, ya sea con `docker compose`, un servicio en el CI o bibliotecas como Testcontainers.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Probar con SQLite algo que va a correr en PostgreSQL es como ensayar un discurso en español para darlo en portugués: se parecen, pero los errores aparecen justo en las diferencias.",
      },
      {
        type: "code",
        lang: "yaml",
        code: `# .github/workflows/test.yml (fragmento)
services:
  postgres:
    image: postgres:18
    env:
      POSTGRES_PASSWORD: test
    ports: ["5432:5432"]
    options: >-
      --health-cmd "pg_isready -U postgres"
      --health-interval 5s --health-retries 10`,
        caption: "GitHub Actions levanta un PostgreSQL para el job y espera a que esté listo.",
      },
      {
        type: "p",
        text: "Para que los tests no se pisen, una técnica muy usada es abrir una transacción al empezar cada test y hacer `ROLLBACK` al terminar: la base queda limpia sin borrar nada a mano. Para código que necesita sus propias transacciones, se recrea el esquema o se vacían las tablas entre tests.",
      },
      {
        type: "check",
        question: "Los tests usan SQLite y pasan. En producción falla `INSERT ... ON CONFLICT ... RETURNING` con un tipo `jsonb`. ¿Qué cambio evita que vuelva a pasar?",
        options: [
          "Agregar más tests sobre SQLite, que cubran también los casos con `ON CONFLICT`.",
          "Correr los tests contra PostgreSQL de la misma versión que producción.",
          "Quitar `jsonb` del código y guardar los atributos como texto, que SQLite entiende bien.",
        ],
        answer: 1,
        explanation: "Los tests solo detectan lo que prueban. Si producción es PostgreSQL 18, los tests deben correr en PostgreSQL 18; con Docker es rápido y no requiere instalar nada.",
      },
      { type: "h2", text: "Migraciones: el esquema también es código" },
      {
        type: "term",
        term: "Migración",
        definition: "un archivo con un cambio de esquema (crear una tabla, agregar una columna) que se guarda en el repositorio y se aplica en orden, igual en todos los entornos.",
      },
      {
        type: "list",
        items: [
          "Cada cambio de esquema es una migración nueva y numerada; nunca se edita una ya aplicada.",
          "Se aplican automáticamente en el despliegue, no a mano en la consola.",
          "Se escriben pensando en tablas grandes: `CONCURRENTLY`, `NOT VALID`, `lock_timeout`.",
          "Herramientas comunes: las de tu framework (Django, Rails, Prisma), Flyway, Liquibase o sqitch.",
        ],
      },
      { type: "h2", text: "Inyección SQL: nunca pegues texto del usuario" },
      {
        type: "code",
        lang: "python",
        code: `# MAL: el texto del usuario se vuelve parte del SQL
cur.execute(f"SELECT * FROM clientes WHERE email = '{email}'")

# BIEN: el valor viaja aparte, como parámetro
cur.execute("SELECT * FROM clientes WHERE email = %s", (email,))`,
        caption: "Ejemplo con psycopg en Python; todas las bibliotecas tienen parámetros (`$1`, `?`, `%s`).",
      },
      {
        type: "p",
        text: "Si alguien escribe `' OR '1'='1` en el formulario, la primera versión devuelve todos los clientes. Con parámetros, PostgreSQL recibe el valor por separado y lo trata siempre como dato, nunca como SQL. Los ORMs usan parámetros por defecto; el riesgo aparece cuando armas SQL a mano.",
      },
      {
        type: "compare",
        caption: "Errores comunes y cómo evitarlos",
        columns: ["Error", "Cómo evitarlo"],
        rows: [
          { label: "Datos", values: ["Dinero en `float`, fechas en `timestamp`", "`numeric` y `timestamptz`"] },
          { label: "Rendimiento", values: ["Claves foráneas sin índice", "Indexa cada columna que referencia"] },
          { label: "Conexiones", values: ["Una conexión por petición, sin pool", "Pool en la app y PgBouncer si hace falta"] },
          { label: "Mantenimiento", values: ["Transacciones abiertas por horas", "`idle_in_transaction_session_timeout`"] },
          { label: "Seguridad", values: ["La app usa `postgres` y la base está en internet", "Rol mínimo, red privada y TLS"] },
        ],
      },
      {
        type: "try",
        prompt: "Antes de salir a producción, arma una lista de cinco cosas que revisarías en la base de tu app, usando lo que aprendiste en la ruta.",
        answer: "Por ejemplo: (1) la app usa un rol con permisos mínimos y la base no está expuesta a internet; (2) hay backups con PITR y probaste restaurarlos; (3) `pg_stat_statements` está activa para encontrar consultas lentas; (4) hay pool de conexiones y `idle_in_transaction_session_timeout`; (5) las migraciones están versionadas y usan `CONCURRENTLY` y `lock_timeout`.",
      },
      {
        type: "check",
        question: "Un compañero propone, para un hotfix urgente, agregar la columna directamente en la consola de producción y «después hacer la migración». ¿Qué riesgo hay?",
        options: [
          "Ninguno, si el cambio es chico: la migración se puede escribir después con calma y nada se rompe mientras tanto.",
          "Que producción quede distinta del repositorio: la migración posterior puede fallar o, si nadie la escribe, el próximo entorno no tendrá la columna.",
          "Que PostgreSQL no permite cambios de estructura desde la consola mientras la base está recibiendo tráfico de producción.",
        ],
        answer: 1,
        explanation: "Las migraciones existen para que todos los entornos tengan exactamente el mismo esquema. Un cambio a mano rompe esa garantía y suele descubrirse en el peor momento. Aun en un hotfix, se escribe la migración y se aplica por el camino normal.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Terminaste la ruta: ya puedes diseñar, consultar y operar PostgreSQL en un equipo real. Para seguir, practica con los ejercicios de cada lección y profundiza en diseño de sistemas, donde vas a combinar PostgreSQL con cachés, colas y réplicas.",
      },
    ],
    keyTakeaways: [
      "Prueba contra PostgreSQL real, de la misma versión que producción, levantado con Docker.",
      "El esquema se cambia con migraciones versionadas, nunca a mano en la consola.",
      "Pasa siempre los valores del usuario como parámetros: nunca armes SQL pegando texto.",
      "Repasa los errores típicos: tipos, índices en claves foráneas, pool, transacciones largas y permisos.",
    ],
  },
];

export default lessons;
