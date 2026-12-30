import type { Lesson } from "../../types";

/** MySQL (formato guiado): lecciones 17–24. Plan: docs/curriculum/mysql.md */
const lessons: Lesson[] = [
  {
    slug: "mysql-bloqueos-y-deadlocks",
    title: "Bloqueos y deadlocks en InnoDB",
    summary: "Por qué un UPDATE sin índice bloquea casi toda la tabla en InnoDB, qué son los gap locks y cómo diagnosticar y reintentar deadlocks.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 9,
    module: "Concurrencia",
    objective: "explicar por qué un `UPDATE` sin índice bloquea casi toda la tabla, diagnosticar esperas y reintentar deadlocks correctamente.",
    blocks: [
      {
        type: "p",
        text: `Un lunes, un script de soporte ejecuta \`UPDATE clientes SET activo = 0 WHERE email = 'x@mail.com'\` dentro de una transacción y se queda abierto. De pronto, toda la app se traba al tocar la tabla de clientes, aunque el script cambió una sola fila. Y en los logs aparece cada tanto «Deadlock found when trying to get lock». Las dos cosas se explican igual.`,
      },
      {
        type: "term",
        term: "Bloqueo de fila",
        definition: `una marca que pone una transacción sobre una fila para que nadie más la cambie hasta su \`COMMIT\` o \`ROLLBACK\`. En InnoDB, en realidad se bloquean entradas de índice.`,
      },
      { type: "h2", text: "InnoDB bloquea lo que recorre" },
      {
        type: "p",
        text: `InnoDB no bloquea «filas abstractas»: bloquea las entradas del índice que recorre para encontrar las filas. Si \`email\` tiene índice, el \`UPDATE\` baja directo a esa entrada y bloquea solo esa. Si no lo tiene, recorre el índice clustered completo y, en \`REPEATABLE READ\`, deja bloqueada cada fila que miró. En la práctica, bloqueó la tabla.`,
      },
      {
        type: "check",
        question: `¿Cuál es la forma más efectiva de que un \`UPDATE … WHERE email = ?\` no trabe al resto de la app?`,
        options: [
          `Subir \`innodb_lock_wait_timeout\`, para que las demás consultas esperen sin fallar.`,
          `Crear un índice en \`email\` y mantener la transacción corta.`,
          `Ejecutarlo de noche, cuando casi nadie usa la tabla.`,
        ],
        answer: 1,
        explanation: `Con índice, InnoDB bloquea solo la entrada que necesita. Subir el timeout solo hace que los demás esperen más. Y la transacción corta libera el bloqueo enseguida.`,
      },
      { type: "h2", text: "Gap locks: bloquear el hueco" },
      {
        type: "term",
        term: "Gap lock (bloqueo de hueco)",
        definition: `un bloqueo sobre el espacio entre dos valores de un índice, que impide insertar filas nuevas ahí. InnoDB lo usa en \`REPEATABLE READ\` para que no aparezcan filas «fantasma».`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Sesión A (REPEATABLE READ). Hay pedidos de los clientes 10 y 20, ninguno entre medio
START TRANSACTION;
SELECT * FROM pedidos WHERE cliente_id BETWEEN 12 AND 18 FOR UPDATE;  -- 0 filas

-- Sesión B: queda esperando, aunque A no encontró nada
INSERT INTO pedidos (cliente_id, total) VALUES (15, 100);`,
      },
      {
        type: "p",
        text: `A no encontró filas, pero bloqueó el hueco entre 10 y 20 para que, si vuelve a leer, el resultado sea el mismo. B quiere insertar justo en ese hueco y espera. Con \`READ COMMITTED\`, la mayoría de estos bloqueos de hueco desaparecen: es una de las razones por las que muchos equipos lo eligen.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- ¿Quién espera a quién ahora mismo?
SELECT * FROM sys.innodb_lock_waits;

-- Transacciones abiertas, de la más vieja a la más nueva
SELECT trx_id, trx_started, trx_rows_locked, trx_query
FROM information_schema.innodb_trx
ORDER BY trx_started;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Si una espera supera \`innodb_lock_wait_timeout\` (50 segundos por defecto), MySQL devuelve el error 1205, pero deshace solo la sentencia que esperaba, no la transacción completa. Tu código debe hacer \`ROLLBACK\` explícito; si sigue y hace \`COMMIT\`, confirma una transacción a medias.`,
      },
      { type: "h2", text: "Deadlocks: esperas en círculo" },
      {
        type: "term",
        term: "Deadlock",
        definition: `dos transacciones que se esperan mutuamente: cada una tiene un bloqueo que la otra necesita. Ninguna puede avanzar.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Dos personas en una cena: una agarró el cuchillo y espera el tenedor; la otra agarró el tenedor y espera el cuchillo. Si nadie suelta, no come nadie. InnoDB actúa como el mozo que se da cuenta y le saca el cubierto a una de las dos.`,
      },
      {
        type: "diagram",
        caption: `La transacción A bloqueó la cuenta 1 y espera la 2; B bloqueó la 2 y espera la 1. InnoDB lo detecta y cancela una.`,
        layout: "flow",
        nodes: [
          { label: "A bloquea cuenta 1" },
          { label: "B bloquea cuenta 2" },
          { label: "A espera la 2", highlight: true },
          { label: "B espera la 1", highlight: true },
          { label: "InnoDB cancela B", sub: "error 1213" },
        ],
      },
      {
        type: "p",
        text: `InnoDB detecta el círculo al instante, deshace la transacción que considera más barata y le devuelve el error 1213. Un deadlock no es una catástrofe: es esperable con muchos usuarios. Tu código tiene que **reintentar la transacción completa**, desde el \`START TRANSACTION\`, un par de veces con una pequeña pausa.`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          `Accede a las filas siempre en el mismo orden; por ejemplo, actualiza las cuentas de menor a mayor \`id\`.`,
          `Mantén las transacciones cortas, sin llamadas a servicios externos en el medio.`,
          `Indexa las columnas del \`WHERE\` de tus \`UPDATE\` y \`DELETE\` para bloquear menos.`,
          `Cambia «consultar y después insertar» por un upsert con \`ON DUPLICATE KEY UPDATE\`.`,
        ],
      },
      {
        type: "try",
        prompt: `Una transferencia hace \`UPDATE\` de la cuenta origen y después de la destino. Ana le transfiere a Beto y Beto a Ana en el mismo instante, y aparece un deadlock. ¿Cómo lo evitas sin cambiar el resultado?`,
        answer: `Actualiza siempre primero la cuenta de \`id\` menor y después la de \`id\` mayor, sin importar cuál es origen y cuál destino. Así las dos transacciones piden los bloqueos en el mismo orden: una espera a la otra en lugar de cruzarse. Igual conviene dejar el reintento ante el error 1213.`,
      },
      {
        type: "p",
        text: `Para investigar los deadlocks que se repiten, \`SHOW ENGINE INNODB STATUS\` muestra el último en la sección «LATEST DETECTED DEADLOCK», con las dos sentencias y los bloqueos. Con \`innodb_print_all_deadlocks = ON\` quedan todos registrados en el log de errores.`,
      },
      {
        type: "check",
        question: `Tu API recibe el error 1213 en una transacción de tres sentencias. ¿Qué debe hacer el código?`,
        options: [
          `Reintentar solo la última sentencia, que es la que recibió el error de deadlock.`,
          `Reintentar la transacción completa desde el principio, con un límite de intentos.`,
          `Mostrarle al usuario un error definitivo, porque un deadlock indica datos inconsistentes.`,
        ],
        answer: 1,
        explanation: `InnoDB ya deshizo toda la transacción, así que repetir solo la última sentencia dejaría el trabajo a medias. Se repite completa, con un límite de intentos para no entrar en un bucle.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya entiendes cómo se comporta MySQL con muchos usuarios a la vez. En el último módulo lo llevas a producción, empezando por algo que no puede esperar: quién puede conectarse y qué puede hacer cada cuenta.`,
      },
    ],
    keyTakeaways: [
      `InnoDB bloquea las entradas de índice que recorre: sin índice, bloqueas casi toda la tabla.`,
      `Los gap locks de \`REPEATABLE READ\` impiden inserciones en rangos; \`READ COMMITTED\` usa muchos menos.`,
      `Ante el error 1213 (deadlock), reintenta la transacción completa.`,
      `Orden consistente, transacciones cortas, índices y upserts previenen la mayoría de los deadlocks.`,
    ],
  },
  // ───────────────────────── En producción ─────────────────────────
  {
    slug: "mysql-usuarios-roles-y-privilegios",
    title: "Usuarios, roles y mínimo privilegio",
    summary: "Crea cuentas usuario@host con conexión cifrada, agrupa permisos en roles y dale a cada servicio solo los privilegios que necesita en MySQL.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "crear cuentas `usuario@host` con conexión cifrada, agrupar permisos en roles y darle a cada servicio solo lo que necesita.",
    practice: ["mysql-usuarios-minimo-privilegio"],
    blocks: [
      {
        type: "p",
        text: `Una startup conecta su API a MySQL con el usuario \`root\`. Un día, un buscador de la app tiene una inyección SQL: alguien escribe un texto especial y logra ejecutar comandos. Como la app era \`root\`, el atacante no solo leyó datos: borró tablas y creó su propio usuario. Con una cuenta de permisos justos, el daño habría sido mucho menor.`,
      },
      {
        type: "term",
        term: "Cuenta",
        definition: `en MySQL, el par \`'usuario'@'host'\`: un nombre más desde dónde se puede conectar. \`'api'@'10.0.%'\` y \`'api'@'%'\` son dos cuentas distintas.`,
      },
      {
        type: "term",
        term: "Privilegio",
        definition: `un permiso concreto, como \`SELECT\` (leer) o \`DELETE\` (borrar), sobre una base, una tabla o incluso una columna.`,
      },
      { type: "h2", text: "Crear la cuenta de la app" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE USER 'api_tienda'@'10.0.%'
  IDENTIFIED BY 'una-clave-larga-del-gestor-de-secretos'
  REQUIRE SSL
  FAILED_LOGIN_ATTEMPTS 5 PASSWORD_LOCK_TIME 1;

GRANT SELECT, INSERT, UPDATE, DELETE ON tienda.* TO 'api_tienda'@'10.0.%';

SHOW GRANTS FOR 'api_tienda'@'10.0.%';`,
      },
      {
        type: "list",
        items: [
          `\`'10.0.%'\`: solo acepta conexiones desde la red interna de la app.`,
          `\`REQUIRE SSL\`: rechaza conexiones que no estén cifradas.`,
          `\`FAILED_LOGIN_ATTEMPTS 5 PASSWORD_LOCK_TIME 1\`: tras 5 intentos fallidos, bloquea la cuenta un día.`,
          `El \`GRANT\` da solo leer y modificar filas de \`tienda\`: nada de borrar tablas ni tocar otras bases.`,
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como las llaves de un edificio de oficinas. La persona de limpieza tiene llave de todos los pisos pero no de la caja fuerte; el contador, de la oficina de administración. Nadie anda con la llave maestra «por si acaso».`,
      },
      {
        type: "check",
        question: `La API necesita leer y guardar pedidos. ¿Qué privilegios le das?`,
        options: [
          `\`GRANT ALL ON *.*\`, para no tener problemas de permisos más adelante.`,
          `\`SELECT, INSERT, UPDATE, DELETE\` sobre \`tienda.*\`.`,
          `\`SELECT\` sobre \`*.*\` y \`ALL\` sobre \`tienda.*\`.`,
        ],
        answer: 1,
        explanation: `La API solo maneja filas de su base. \`ALL\` incluye \`DROP\` y \`ALTER\`; \`*.*\` abarca todas las bases, incluida la de usuarios de MySQL. Si alguien se aprovecha de la app, solo puede hacer lo que la cuenta permite.`,
      },
      { type: "h2", text: "Roles: permisos con nombre" },
      {
        type: "term",
        term: "Rol",
        definition: `un conjunto de privilegios con nombre que se asigna a varias cuentas. Si cambias el rol, cambian todas las cuentas que lo tienen.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE ROLE 'tienda_lectura', 'tienda_migraciones';
GRANT SELECT ON tienda.* TO 'tienda_lectura';
GRANT CREATE, ALTER, DROP, INDEX, REFERENCES ON tienda.* TO 'tienda_migraciones';

CREATE USER 'reportes'@'10.0.8.%' IDENTIFIED BY '…' REQUIRE SSL;
GRANT 'tienda_lectura' TO 'reportes'@'10.0.8.%';
SET DEFAULT ROLE 'tienda_lectura' TO 'reportes'@'10.0.8.%';`,
      },
      {
        type: "p",
        text: `Un detalle que confunde: un rol asignado no está activo hasta que lo activas. \`SET DEFAULT ROLE\` hace que se active solo al conectarse. Sin esa línea, la cuenta \`reportes\` se conecta y no puede leer nada.`,
      },
      {
        type: "compare",
        caption: `Una cuenta por función, cada una con lo justo`,
        columns: ["Privilegios", "Quién la usa"],
        rows: [
          { label: "api_tienda", values: ["SELECT, INSERT, UPDATE, DELETE", "La API en producción"] },
          { label: "migraciones", values: ["CREATE, ALTER, DROP, INDEX", "El pipeline de despliegue"] },
          { label: "reportes", values: ["SELECT (rol tienda_lectura)", "La herramienta de BI"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Nunca uses \`GRANT ALL ON *.*\`, \`WITH GRANT OPTION\` ni hosts \`'%'\` para una app. Privilegios administrativos como \`FILE\` o \`SUPER\` convierten una inyección SQL en el control del servidor. Y revisa cada tanto \`SELECT user, host FROM mysql.user\` para borrar cuentas de prueba o anónimas.`,
      },
      {
        type: "try",
        prompt: `El equipo de soporte necesita ver el nombre y la ciudad de los clientes, pero no su email ni su teléfono. ¿Cómo le das acceso?`,
        answer: `Con privilegios por columna: \`GRANT SELECT (id, nombre, ciudad) ON tienda.clientes TO 'soporte'@'10.0.9.%';\`. Si intenta leer \`email\`, MySQL lo rechaza. Otra opción es crear una vista con esas columnas y darle \`SELECT\` solo sobre la vista.`,
      },
      {
        type: "check",
        question: `Asignaste el rol \`tienda_lectura\` a la cuenta \`reportes\`, pero al conectarse recibe «SELECT command denied». ¿Qué falta?`,
        options: [
          `Reiniciar MySQL para que tome los roles nuevos de la cuenta.`,
          `Activar el rol con \`SET DEFAULT ROLE\` (o con \`SET ROLE\` en la sesión).`,
          `Darle \`ALL\` a la cuenta, porque los roles solo sirven para cuentas de administración.`,
        ],
        answer: 1,
        explanation: `Los roles asignados empiezan inactivos. \`SET DEFAULT ROLE\` los activa automáticamente en cada conexión. Otra alternativa global es la variable \`activate_all_roles_on_login\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu app ya tiene una cuenta con permisos justos. En la próxima lección vas a ver cómo debe conectarse esa app: con un pool, consultas parametrizadas que bloquean la inyección SQL y un servidor que no acepta conexiones sin cifrar.`,
      },
    ],
    keyTakeaways: [
      `Una cuenta es \`'usuario'@'host'\`: restringe el host a la red de la app.`,
      `Da a cada servicio solo los privilegios que necesita, sobre su base.`,
      `Agrupa permisos en roles y actívalos con \`SET DEFAULT ROLE\`.`,
      `Separa la cuenta de la app de la de migraciones y nunca uses \`root\` en una app.`,
    ],
  },
  {
    slug: "mysql-conexion-segura-desde-tu-app",
    title: "Conectar tu app de forma segura",
    summary: "Conecta tu app a MySQL con un pool de conexiones, consultas parametrizadas contra la inyección SQL, TLS y un servidor bien configurado.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "conectar una app con un pool, consultas parametrizadas y TLS, y endurecer la configuración del servidor.",
    blocks: [
      {
        type: "p",
        text: `El buscador de una tienda arma la consulta así: \`"SELECT * FROM productos WHERE nombre LIKE '%" + texto + "%'"\`. Funciona, hasta que alguien busca \`' OR '1'='1\` y la tienda muestra productos ocultos, o algo peor. A la vez, cada pedido abre una conexión nueva y en hora pico MySQL rechaza conexiones. Las dos fallas están en cómo la app habla con la base.`,
      },
      {
        type: "term",
        term: "Inyección SQL",
        definition: `un ataque en el que alguien escribe texto que la app pega dentro de una consulta, de forma que ese texto se ejecuta como SQL en lugar de tratarse como dato.`,
      },
      {
        type: "term",
        term: "Consulta parametrizada",
        definition: `una consulta con marcadores (\`?\`) donde el driver envía los valores por separado del texto SQL. MySQL nunca los interpreta como código.`,
      },
      { type: "h2", text: "Pool y parámetros" },
      {
        type: "term",
        term: "Pool de conexiones",
        definition: `un grupo de conexiones abiertas que la app reutiliza. Abrir una conexión cuesta tiempo; tomar una del pool es casi instantáneo.`,
      },
      {
        type: "code",
        lang: "javascript",
        code: `import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,           // la cuenta con permisos justos
  password: process.env.DB_PASSWORD,   // desde un gestor de secretos
  database: "tienda",
  connectionLimit: 10,
  charset: "utf8mb4",
  timezone: "Z",                       // fechas en UTC
});

const [filas] = await pool.execute(
  "SELECT id, nombre FROM productos WHERE nombre LIKE ?", [\`%\${texto}%\`]);`,
      },
      {
        type: "p",
        text: `El pool mantiene hasta 10 conexiones y las presta a cada pedido. \`execute\` envía la consulta con el \`?\` y, por separado, el valor. Si alguien escribe \`' OR '1'='1\`, MySQL busca productos cuyo nombre contenga literalmente ese texto. Las credenciales salen de variables de entorno, nunca del código.`,
      },
      {
        type: "check",
        question: `¿Por qué la consulta con \`?\` es inmune a la inyección y la concatenada no?`,
        options: [
          `Porque el driver borra las comillas y los punto y coma del texto del usuario antes de armar la consulta final.`,
          `Porque el valor viaja separado del SQL: MySQL ya entendió la consulta antes de ver el dato y lo trata como valor.`,
          `Porque \`execute\` es más rápido que \`query\`, y la inyección necesita tiempo para colarse entre las sentencias.`,
        ],
        answer: 1,
        explanation: `Con la concatenación, el texto del usuario pasa a formar parte del SQL. Con parámetros, la estructura de la consulta queda fija y el valor nunca puede convertirse en código, tenga las comillas que tenga.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Los nombres de columnas y tablas no se pueden parametrizar. Si el usuario elige el orden («por precio», «por fecha»), valida contra una lista cerrada (\`const permitidos = ["precio", "creado_en"]\`) y rechaza todo lo demás. Nunca pegues ese texto directo en el \`ORDER BY\`.`,
      },
      {
        type: "p",
        text: `Sobre el tamaño del pool: más no es mejor. Cada conexión es un hilo dentro de MySQL, y con demasiadas consultas activas a la vez compiten por CPU y bloqueos. Si tienes 20 instancias de la API con 10 conexiones cada una, son 200 conexiones: revisa que entren en el \`max_connections\` del servidor.`,
      },
      { type: "h2", text: "Cifrado y servidor endurecido" },
      {
        type: "term",
        term: "TLS",
        definition: `el protocolo que cifra los datos que viajan por la red, el mismo que protege las páginas con candado del navegador. MySQL lo usa entre la app y el servidor.`,
      },
      {
        type: "code",
        lang: "text",
        code: `[mysqld]
bind-address             = 10.0.1.15   # solo la interfaz interna
require_secure_transport = ON          # rechaza conexiones sin TLS
local_infile             = OFF         # impide cargar archivos del cliente
skip_name_resolve        = ON          # cuentas por IP, sin búsquedas DNS`,
      },
      {
        type: "p",
        text: `Con \`require_secure_transport\`, toda conexión debe ser cifrada. En el cliente, lo más seguro es además **verificar el certificado** del servidor (en el cliente \`mysql\`, \`--ssl-mode=VERIFY_IDENTITY\`; en los drivers, la opción \`ssl\` con el certificado de la autoridad). Así no te conectas por error a un servidor impostor.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `El método de contraseña por defecto es \`caching_sha2_password\`. El viejo \`mysql_native_password\` viene desactivado en 8.4 y ya no existe en la serie 9. Si un driver muy antiguo no conecta, actualiza el driver en lugar de volver al método viejo.`,
      },
      {
        type: "try",
        prompt: `Revisa esta lista de una app y marca qué cambiarías: (1) contraseña de la base en el repositorio, (2) puerto 3306 abierto a internet, (3) pool de 10 conexiones, (4) \`ORDER BY\` armado con el texto que manda el navegador.`,
        answer: `Cambiarías la 1 (la contraseña va en variables de entorno o un gestor de secretos), la 2 (MySQL solo debe escuchar en la red interna, con \`bind-address\` y firewall) y la 4 (valida el orden contra una lista cerrada). La 3 está bien.`,
      },
      {
        type: "check",
        question: `Tienes \`REQUIRE SSL\` en la cuenta, pero el cliente no verifica el certificado del servidor. ¿Qué riesgo queda?`,
        options: [
          `Ninguno: la conexión ya está cifrada, y eso alcanza para que nadie pueda interceptarla.`,
          `Alguien que se haga pasar por el servidor podría recibir la conexión cifrada sin que la app lo note.`,
          `Que las consultas sean más lentas, porque el cliente vuelve a negociar el cifrado en cada una.`,
        ],
        answer: 1,
        explanation: `Cifrar sin verificar protege de quien solo escucha la red, pero no de un impostor en el medio. Verificar el certificado confirma que hablas con tu servidor.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tu app ya se conecta bien. Ahora mira hacia adentro del servidor: cómo usa InnoDB la memoria y el disco, por qué un commit sobrevive a un corte de luz y qué parámetros conviene ajustar.`,
      },
    ],
    keyTakeaways: [
      `Usa consultas parametrizadas siempre; valida nombres de columnas contra una lista cerrada.`,
      `Reutiliza conexiones con un pool de tamaño moderado.`,
      `Exige TLS en el servidor y verifica el certificado desde el cliente.`,
      `MySQL debe escuchar solo en la red interna, con credenciales fuera del código.`,
    ],
  },
  {
    slug: "mysql-rendimiento-del-servidor",
    title: "InnoDB por dentro: memoria, disco y conexiones",
    summary: "Cómo usa InnoDB el buffer pool y el redo log, qué garantiza la durabilidad de un commit y qué parámetros de MySQL ajustar midiendo antes.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar buffer pool, redo log y durabilidad, y ajustar los parámetros que importan midiendo antes y después.",
    blocks: [
      {
        type: "p",
        text: `Las consultas ya tienen buenos índices, pero el servidor anda lento en hora pico y cada tanto se congela unos segundos. Alguien propone duplicar la RAM; otro, copiar una configuración de un blog. Antes de tocar nada, conviene entender cómo usa InnoDB la memoria y el disco.`,
      },
      {
        type: "term",
        term: "Buffer pool",
        definition: `la memoria donde InnoDB guarda las páginas de datos e índices que se usan seguido. Si lo que necesitas está ahí, no hace falta leer el disco.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `El buffer pool es tu escritorio y el disco, el archivo del sótano. Trabajas con las carpetas que tienes sobre el escritorio; cuando necesitas otra, bajas al sótano, que es mucho más lento. Un escritorio más grande significa menos viajes al sótano.`,
      },
      { type: "h2", text: "Memoria: el buffer pool primero" },
      {
        type: "p",
        text: `\`innodb_buffer_pool_size\` es el parámetro más importante. En un servidor dedicado solo a MySQL se le suele dar entre la mitad y tres cuartos de la RAM. Con \`innodb_dedicated_server = ON\`, MySQL lo calcula solo según la memoria disponible, una buena opción en máquinas o contenedores exclusivos.`,
      },
      {
        type: "p",
        text: `Cuidado con otros buffers, como \`sort_buffer_size\` o \`join_buffer_size\`: se reservan por conexión y por operación. Subirlos «para que ordene más rápido» multiplica el consumo por cada conexión activa y puede dejar al servidor sin memoria.`,
      },
      {
        type: "check",
        question: `Un servidor dedicado a MySQL tiene 32 GB de RAM y un buffer pool de 1 GB. Los datos que se usan a diario ocupan 15 GB. ¿Qué esperas ver?`,
        options: [
          `Todo rápido: InnoDB no depende de la memoria, porque los discos modernos leen igual de rápido.`,
          `Muchas lecturas de disco, porque la mayoría de las páginas no entran en el buffer pool.`,
          `Que MySQL use automáticamente los 32 GB, ignorando el tamaño configurado del buffer pool.`,
        ],
        answer: 1,
        explanation: `Con 1 GB de buffer pool, InnoDB baja al disco una y otra vez. Darle a buffer pool, por ejemplo, unos 20 GB haría que los datos de uso diario vivan en memoria.`,
      },
      { type: "h2", text: "Disco: el redo log y la durabilidad" },
      {
        type: "term",
        term: "Redo log",
        definition: `un registro secuencial donde InnoDB anota cada cambio antes de escribirlo en su lugar definitivo. Si el servidor se cae, lo relee y rehace lo confirmado.`,
      },
      {
        type: "p",
        text: `Al hacer \`COMMIT\`, InnoDB no escribe enseguida las páginas cambiadas: escribe una nota corta en el redo log, que es rápido porque siempre escribe al final. Las páginas se pasan al disco después, con calma. Si el redo log es chico, se llena seguido y InnoDB tiene que vaciar páginas a las apuradas: esos son los congelamientos periódicos. Su tamaño se controla con \`innodb_redo_log_capacity\`.`,
      },
      {
        type: "term",
        term: "Durabilidad",
        definition: `la garantía de que un cambio confirmado no se pierde, aunque se corte la luz un instante después del \`COMMIT\`.`,
      },
      {
        type: "code",
        lang: "text",
        code: `[mysqld]
# Servidor dedicado: punto de partida, no receta
innodb_buffer_pool_size        = 20G
innodb_redo_log_capacity       = 4G
innodb_flush_log_at_trx_commit = 1     # durabilidad total (valor por defecto)
sync_binlog                    = 1     # lo mismo para el binlog (lección de backups)
max_connections                = 500
slow_query_log                 = ON
long_query_time                = 0.5`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Verás consejos de poner \`innodb_flush_log_at_trx_commit = 2\` o \`sync_binlog = 0\` «para escribir más rápido». Es cierto, pero a cambio puedes perder transacciones confirmadas si el sistema operativo o la máquina se caen. En el servidor principal, mantén ambos en 1. Y si un tutorial menciona \`query_cache_size\`, está desactualizado: la query cache se eliminó en MySQL 8.0.`,
      },
      { type: "h2", text: "Conexiones y método de trabajo" },
      {
        type: "p",
        text: `MySQL atiende cada conexión con un hilo. Miles de conexiones inactivas gastan memoria y muchas activas a la vez compiten entre sí. Por eso se usan pools moderados en las apps y, con muchos servicios, un proxy como ProxySQL o MySQL Router que reparte las conexiones.`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          `Mide primero: latencia de consultas, conexiones activas, lecturas de disco y uso de CPU.`,
          `Identifica qué recurso se satura: CPU, disco, memoria, bloqueos o red.`,
          `Cambia un parámetro a la vez con \`SET PERSIST\`, que se aplica en caliente y sobrevive reinicios.`,
          `Compara con las mediciones anteriores y documenta qué cambiaste y por qué.`,
        ],
      },
      {
        type: "try",
        prompt: `\`SHOW GLOBAL STATUS LIKE 'Threads_running'\` muestra 300 hilos activos en un servidor de 16 núcleos, y casi todos esperan bloqueos. ¿Subirías \`max_connections\`?`,
        answer: `No. Más conexiones solo agregarían más hilos a la fila. El problema son las esperas: busca las transacciones largas y las consultas sin índice que bloquean (lecciones de bloqueos y de \`EXPLAIN\`) y revisa el tamaño de los pools de las apps.`,
      },
      {
        type: "check",
        question: `Antes de comprar un servidor más grande, ¿qué revisas primero?`,
        options: [
          `Las consultas e índices: un par de índices bien elegidos suele liberar más capacidad que el doble de RAM.`,
          `Los parámetros de un blog con la configuración «ideal», copiándolos tal cual en el servidor actual.`,
          `Nada: más hardware siempre resuelve el problema, y es más barato que tocar consultas que ya funcionan.`,
        ],
        answer: 0,
        explanation: `La mayoría de los problemas de rendimiento vienen de consultas que leen de más. \`sys.statements_with_full_table_scans\` y el top de \`performance_schema\` te muestran dónde está el trabajo de sobra.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `El servidor está bien ajustado. Pero las apps cambian todas las semanas, y con ellas las tablas. En la próxima lección vas a ver cómo agregar columnas e índices a tablas enormes sin congelar la app, y cómo testear tu código contra un MySQL real.`,
      },
    ],
    keyTakeaways: [
      `El buffer pool es el parámetro clave: en un servidor dedicado, entre la mitad y tres cuartos de la RAM.`,
      `El redo log hace rápidos y durables los commits; si es chico, provoca congelamientos.`,
      `Mantén \`innodb_flush_log_at_trx_commit = 1\` y \`sync_binlog = 1\` en el servidor principal.`,
      `Mide, cambia un parámetro a la vez con \`SET PERSIST\` y compara.`,
    ],
  },
  {
    slug: "mysql-migraciones-sin-cortes-y-testing",
    title: "Migraciones sin cortes y tests con MySQL real",
    summary: "Cambia el esquema de tablas grandes sin congelar la app (metadata locks, ALGORITHM=INSTANT, gh-ost) y testea contra un MySQL real en Docker.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 8,
    module: "En producción",
    objective: "cambiar el esquema de una tabla grande sin congelar la app y testear tu código contra un MySQL real.",
    blocks: [
      {
        type: "p",
        text: `El martes a las 11, el pipeline despliega una migración que agrega una columna a \`pedidos\`. A los pocos segundos, todas las consultas a esa tabla se quedan esperando y la tienda se cae. La tabla tenía 50 millones de filas, pero el problema no fue el tamaño: fue un reporte que llevaba diez minutos con una transacción abierta.`,
      },
      {
        type: "term",
        term: "Migración",
        definition: `un archivo versionado con los cambios de estructura de la base (crear tablas, agregar columnas), que se aplica igual en todos los entornos.`,
      },
      {
        type: "term",
        term: "Metadata lock",
        definition: `un bloqueo sobre la definición de una tabla. Cualquier consulta toma uno compartido; un \`ALTER TABLE\` necesita uno exclusivo, aunque sea un instante.`,
      },
      { type: "h2", text: "La cola detrás del ALTER" },
      {
        type: "diagram",
        caption: `El ALTER espera a la transacción vieja y todas las consultas nuevas se forman detrás del ALTER.`,
        layout: "flow",
        nodes: [
          { label: "Reporte", sub: "transacción abierta 10 min" },
          { label: "ALTER TABLE", sub: "espera lock exclusivo", highlight: true },
          { label: "SELECT de la app", sub: "espera detrás del ALTER" },
          { label: "Tienda caída", highlight: true },
        ],
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como una caja de supermercado: el \`ALTER\` es el cliente que necesita que la caja esté vacía. Si delante hay alguien que no termina de pagar, el \`ALTER\` espera… y todos los que llegan después se forman detrás del \`ALTER\`, aunque solo quieran comprar un chicle.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Si no consigue el bloqueo en 5 s, falla en lugar de trabar a todos
SET SESSION lock_wait_timeout = 5;

-- Solo cambia metadatos: tarda milisegundos aunque la tabla sea enorme
ALTER TABLE pedidos ADD COLUMN cupon VARCHAR(20) NULL, ALGORITHM = INSTANT;

-- Construye el índice sin bloquear lecturas ni escrituras
ALTER TABLE pedidos ADD INDEX idx_cupon (cupon), ALGORITHM = INPLACE, LOCK = NONE;`,
      },
      {
        type: "p",
        text: `\`lock_wait_timeout\` limita cuánto espera el \`ALTER\` el metadata lock; por defecto es larguísimo. Si falla, reintentas en otro momento sin haber caído la tienda. \`ALGORITHM = INSTANT\` agrega la columna tocando solo la definición. Si MySQL no puede hacerlo así, da error en lugar de copiar la tabla entera sin avisar.`,
      },
      {
        type: "term",
        term: "DDL en línea",
        definition: `un cambio de estructura que MySQL hace mientras la tabla sigue en uso, sin bloquear lecturas ni escrituras durante la mayor parte del trabajo.`,
      },
      {
        type: "check",
        question: `Tu migración pone \`ALGORITHM = INSTANT\` y MySQL responde con un error de que no lo soporta para ese cambio. ¿Qué significa?`,
        options: [
          `Que la migración igual se aplicó, pero copiando la tabla entera en lugar de hacerlo al instante.`,
          `Que no se aplicó nada: ese cambio no puede ser instantáneo y tienes que elegir otro método a propósito.`,
          `Que la tabla está dañada y hay que repararla antes de poder cambiar su estructura.`,
        ],
        answer: 1,
        explanation: `Pedir el algoritmo explícitamente es una protección: si no se puede, MySQL falla y no hace una copia lenta escondida. Ahí decides: \`INPLACE\`, una herramienta como gh-ost o una ventana de mantenimiento.`,
      },
      {
        type: "p",
        text: `Para cambios que ni \`INSTANT\` ni \`INPLACE\` resuelven bien, como cambiar el tipo de una columna en una tabla gigante, los equipos usan **gh-ost** o **pt-online-schema-change**. Crean una copia de la tabla con la estructura nueva, la llenan de a poco mientras siguen los cambios, y al final intercambian los nombres.`,
      },
      { type: "h2", text: "Cambios en pasos: expandir y contraer" },
      {
        type: "list",
        ordered: true,
        items: [
          `Agrega lo nuevo sin romper lo viejo (por ejemplo, la columna \`email_contacto\`).`,
          `Despliega código que escribe en las dos columnas y copia los datos viejos por tandas.`,
          `Cambia el código para leer solo de la nueva.`,
          `En un despliegue posterior, borra la columna vieja.`,
        ],
      },
      {
        type: "try",
        prompt: `Quieres renombrar la columna \`mail\` a \`email\` en una tabla que usan tres servicios que se despliegan en días distintos. ¿Por qué no basta con un \`ALTER TABLE … RENAME COLUMN\`?`,
        answer: `Porque en el instante del renombre, los servicios que aún no se actualizaron siguen pidiendo \`mail\` y fallan. Con expandir y contraer, ambas columnas conviven hasta que todos los servicios usan \`email\`, y recién entonces se borra \`mail\`.`,
      },
      { type: "h2", text: "Tests contra un MySQL real" },
      {
        type: "p",
        text: `Testear con SQLite «porque es más fácil» esconde diferencias: collations, \`ON DUPLICATE KEY UPDATE\`, bloqueos y tipos se comportan distinto. Lo habitual es levantar el mismo MySQL de producción en un contenedor durante los tests, aplicar las migraciones y correr las pruebas. Con Testcontainers es una línea:`,
      },
      {
        type: "code",
        lang: "javascript",
        code: `import { MySqlContainer } from "@testcontainers/mysql";

const mysql = await new MySqlContainer("mysql:8.4").start();
process.env.DATABASE_URL = mysql.getConnectionUri();
await aplicarMigraciones();      // las mismas que en producción
// … correr los tests …
await mysql.stop();`,
      },
      {
        type: "check",
        question: `Tus tests pasan con SQLite, pero en producción falla un \`UNIQUE\` con \`Ana@x.com\` y \`ana@x.com\`. ¿Qué cambio en los tests lo habría detectado?`,
        options: [
          `Agregar más tests en SQLite, que cubran también los emails con mayúsculas y minúsculas.`,
          `Correr los tests contra la misma versión de MySQL que producción, con las mismas migraciones.`,
          `Desactivar el \`UNIQUE\` en producción, para que se comporte igual que en los tests.`,
        ],
        answer: 1,
        explanation: `La collation de MySQL considera iguales esos emails y SQLite, por defecto, no. Testear contra el mismo motor y versión hace que este tipo de diferencias aparezcan antes de producción.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya puedes cambiar la base sin miedo. Pero ¿y si alguien borra datos por error, o falla el disco? En la próxima lección armas lo que te salva en el peor día: backups y recuperación a un instante exacto.`,
      },
    ],
    keyTakeaways: [
      `Un \`ALTER\` necesita un metadata lock exclusivo: una transacción larga puede trabar a todos detrás.`,
      `Usa \`lock_wait_timeout\` bajo en migraciones y pide \`ALGORITHM = INSTANT\` o \`INPLACE, LOCK = NONE\`.`,
      `Para cambios grandes, gh-ost o pt-online-schema-change; para renombres, expandir y contraer.`,
      `Testea contra la misma versión de MySQL que producción, en un contenedor.`,
    ],
  },
  {
    slug: "mysql-backups-y-recuperacion",
    title: "Backups y recuperación a un punto en el tiempo",
    summary: "Backups lógicos con mysqldump o MySQL Shell, físicos con XtraBackup, binlogs para volver a un instante exacto y cómo probar que todo funciona.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "elegir entre backups lógicos y físicos, recuperar datos hasta justo antes de un error y probar que tus backups sirven.",
    blocks: [
      {
        type: "p",
        text: `A las 14:32, alguien ejecuta \`DELETE FROM pedidos\` en producción creyendo que estaba en la base de pruebas. Había réplicas, pero el borrado se copió a todas en milisegundos. El backup de anoche existe, aunque recuperar desde ahí perdería todos los pedidos de la mañana. La pregunta es: ¿se puede volver a las 14:31?`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Las réplicas no son backups. Copian todo lo que pasa en el servidor principal, incluidos los errores humanos. Un backup es una copia independiente, guardada en otro lugar, que no cambia cuando cambia la base.`,
      },
      { type: "h2", text: "Lógicos y físicos" },
      {
        type: "term",
        term: "Backup lógico",
        definition: `una exportación de los datos como sentencias SQL o archivos de texto. Es portable y permite recuperar una sola tabla, pero restaurar una base grande es lento.`,
      },
      {
        type: "term",
        term: "Backup físico",
        definition: `una copia de los archivos de datos de InnoDB tal como están en el disco. Restaurar es copiar archivos: mucho más rápido en bases grandes.`,
      },
      {
        type: "code",
        lang: "bash",
        code: `# Lógico: foto consistente sin bloquear tablas InnoDB
mysqldump --single-transaction --routines --triggers --events \\
  --source-data=2 -h db-replica -u backup -p tienda | gzip > tienda.sql.gz

# Lógico en paralelo con MySQL Shell (más rápido en bases grandes)
mysqlsh backup@db-replica -- util dump-instance /backups/2026-12-01 --threads=8

# Físico con Percona XtraBackup
xtrabackup --backup --target-dir=/backups/full --user=backup`,
      },
      {
        type: "p",
        text: `\`--single-transaction\` abre una transacción y exporta la foto de ese momento sin frenar a la app. \`--source-data=2\` anota en el archivo la posición del binary log de ese instante, que vas a necesitar enseguida. Fíjate que el backup se toma desde una réplica: así no se carga el servidor principal.`,
      },
      {
        type: "compare",
        caption: `Qué tipo de backup conviene para cada necesidad`,
        columns: ["Lógico (mysqldump, MySQL Shell)", "Físico (XtraBackup)"],
        rows: [
          { label: "Restaurar 500 GB", values: ["Horas: hay que reconstruir índices", "Mucho más rápido: se copian archivos"] },
          { label: "Recuperar una sola tabla", values: ["Fácil", "Más trabajoso"] },
          { label: "Cambiar de versión de MySQL", values: ["Sirve", "Solo entre versiones compatibles"] },
        ],
      },
      {
        type: "check",
        question: `Una base de 800 GB tiene que poder restaurarse en menos de una hora si se rompe el servidor. ¿Qué backup es el principal?`,
        options: [
          `Un \`mysqldump\` diario, porque un archivo SQL es lo más rápido de volver a cargar.`,
          `Un backup físico, complementado con dumps lógicos para recuperar tablas sueltas.`,
          `Las réplicas, que ya tienen todos los datos y reemplazan a cualquier backup.`,
        ],
        answer: 1,
        explanation: `Reimportar 800 GB de SQL tarda demasiado. Un backup físico se restaura copiando archivos. Los lógicos siguen siendo útiles para granularidad, y las réplicas no protegen de errores humanos.`,
      },
      { type: "h2", text: "Volver a las 14:31: binlogs" },
      {
        type: "term",
        term: "Binary log (binlog)",
        definition: `el registro de MySQL con cada cambio confirmado, en orden. Sirve para replicar y para «reproducir» los cambios ocurridos después de un backup.`,
      },
      {
        type: "term",
        term: "Recuperación a un punto en el tiempo (PITR)",
        definition: `restaurar el último backup y aplicar encima los binlogs hasta un instante elegido, por ejemplo justo antes de un error.`,
      },
      {
        type: "code",
        lang: "bash",
        code: `# 1) Restaurar el backup de anoche en un servidor aparte
# 2) Aplicar los binlogs desde la posición del backup hasta las 14:31:59
mysqlbinlog --start-position=157 --stop-datetime="2026-12-01 14:31:59" \\
  binlog.000411 binlog.000412 | mysql -u admin -p
# 3) Copiar los pedidos recuperados a producción`,
      },
      {
        type: "p",
        text: `El backup te lleva a anoche; los binlogs, desde ahí hasta un segundo antes del desastre. La posición de inicio es la que anotó \`--source-data\`. Para que esto funcione, los binlogs se copian de forma continua a otro almacenamiento: si el servidor los borra antes, pierdes esa capacidad.`,
      },
      {
        type: "try",
        prompt: `Tu jefa pregunta: «¿Cuántos datos podemos perder y cuánto tardamos en volver?». Con backups físicos diarios y binlogs copiados cada 5 minutos, ¿qué le respondes?`,
        answer: `Podemos perder como mucho unos 5 minutos de cambios (los binlogs aún no copiados): eso es el RPO. El tiempo de vuelta, el RTO, es lo que tarde restaurar el backup físico más aplicar los binlogs, y no se adivina: se mide en un simulacro.`,
      },
      {
        type: "list",
        items: [
          `Cifra los backups y guárdalos fuera del servidor, en otra cuenta o región.`,
          `Usa un usuario de backup con los privilegios mínimos que pide la herramienta.`,
          `Prueba restaurar de forma automática y periódica, y mide cuánto tarda.`,
          `Escribe un procedimiento paso a paso: en plena emergencia nadie debería leer el manual por primera vez.`,
        ],
      },
      {
        type: "check",
        question: `Hace un año que se toman backups todas las noches y nunca se restauró ninguno. ¿Qué tan protegidos están?`,
        options: [
          `Totalmente: los backups existen y se generan sin errores todas las noches desde hace un año.`,
          `No lo saben: un backup que nunca se probó puede estar incompleto, dañado o tardar mucho más de lo esperado.`,
          `Protegidos, siempre que los archivos pesen lo mismo cada día, porque eso muestra que la copia está completa.`,
        ],
        answer: 1,
        explanation: `Lo que falla en un simulacro habría fallado en el incidente real, con clientes esperando. Restaurar periódicamente es la única forma de saber que el backup sirve y cuánto se tarda.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Los backups te salvan de los errores. Para que la app siga funcionando cuando un servidor se cae, y para repartir la carga de lectura, necesitas réplicas. Eso viene en la próxima lección.`,
      },
    ],
    keyTakeaways: [
      `Las réplicas no son backups: copian también los errores humanos.`,
      `Lógicos para portabilidad y tablas sueltas; físicos para restaurar rápido bases grandes.`,
      `Backup más binlogs copiados de forma continua permiten volver a un instante exacto.`,
      `Un backup que nunca se restauró no está probado: haz simulacros y mide el tiempo.`,
    ],
  },
  {
    slug: "mysql-replicacion-y-gtid",
    title: "Réplicas, GTID y alta disponibilidad",
    summary: "Cómo replica MySQL con binlogs y GTID, cómo configurar una réplica, el retraso de replicación y las opciones de alta disponibilidad.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 9,
    module: "En producción",
    objective: "explicar cómo replica MySQL, configurar una réplica con GTID y evitar el error de leer de una réplica atrasada.",
    blocks: [
      {
        type: "p",
        text: `Tu tienda tiene un solo servidor MySQL. En las ofertas, los reportes pesados frenan las compras; y si ese servidor se cae, la tienda se cae con él. La solución estándar es tener copias que se mantienen al día solas: réplicas que absorben lecturas y que pueden reemplazar al principal.`,
      },
      {
        type: "term",
        term: "Réplica",
        definition: `un servidor MySQL que recibe y aplica los cambios del servidor principal (el «source») para tener los mismos datos, con unos instantes de diferencia.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en un dictado: el source escribe en su cuaderno (el binlog) y cada réplica copia lo que va leyendo. Si una réplica se distrae, se atrasa, pero puede ponerse al día porque el cuaderno sigue ahí. Si el source se enferma, una réplica pasa al frente.`,
      },
      { type: "h2", text: "Cómo viajan los cambios" },
      {
        type: "diagram",
        caption: `Cada cambio confirmado en el source viaja por el binlog y la réplica lo guarda y lo aplica.`,
        layout: "flow",
        nodes: [
          { label: "COMMIT en el source" },
          { label: "Binary log", sub: "registro de cambios", highlight: true },
          { label: "Relay log", sub: "copia en la réplica" },
          { label: "Aplicadores", sub: "varios hilos en paralelo", highlight: true },
          { label: "Datos de la réplica" },
        ],
      },
      {
        type: "term",
        term: "GTID",
        definition: `un identificador global único para cada transacción, con la forma \`uuid-del-servidor:número\`. Permite que cada réplica sepa exactamente qué transacciones ya aplicó.`,
      },
      {
        type: "p",
        text: `Sin GTID, una réplica recuerda «voy por el archivo tal, posición tal» del source, y cambiar de source exige calcular posiciones a mano. Con GTID, la réplica sabe qué transacciones tiene y pide las que le faltan a cualquier servidor. Hoy, toda replicación nueva debería usar GTID.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- En la réplica (gtid_mode y enforce_gtid_consistency = ON en ambos)
CHANGE REPLICATION SOURCE TO
  SOURCE_HOST = 'db-principal.interno',
  SOURCE_USER = 'replicador',
  SOURCE_PASSWORD = '…',
  SOURCE_SSL = 1,
  SOURCE_AUTO_POSITION = 1;   -- usa GTID: sin calcular posiciones
START REPLICA;
SHOW REPLICA STATUS;          -- ¿está corriendo? ¿cuánto atraso tiene?`,
      },
      {
        type: "p",
        text: `En las versiones actuales los comandos usan \`SOURCE\` y \`REPLICA\`; los viejos con «master» y «slave» ya no existen en 8.4. En \`SHOW REPLICA STATUS\` mira que \`Replica_IO_Running\` y \`Replica_SQL_Running\` digan \`Yes\`, y el atraso en \`Seconds_Behind_Source\`.`,
      },
      {
        type: "check",
        question: `El source se cae y una réplica pasa a ser el nuevo principal. ¿Qué ventaja da GTID a las otras réplicas?`,
        options: [
          `Ninguna: hay que reconstruirlas desde un backup, porque GTID solo sirve para la réplica que pasó a principal.`,
          `Pueden replicar del nuevo principal pidiendo solo las transacciones que les faltan, sin calcular posiciones.`,
          `Hace que no se pierda ninguna transacción, pase lo que pase, aunque el source se caiga antes de enviarlas.`,
        ],
        answer: 1,
        explanation: `Con \`SOURCE_AUTO_POSITION = 1\`, cada réplica compara sus GTID con los del nuevo principal y pide lo que le falta. GTID no garantiza por sí solo cero pérdida: eso depende de si la replicación es asíncrona o semisíncrona.`,
      },
      { type: "h2", text: "El retraso existe" },
      {
        type: "term",
        term: "Retraso de replicación",
        definition: `el tiempo que tarda un cambio del source en aparecer en la réplica. Normalmente es poco, pero con cargas pesadas puede ser de segundos o más.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: el usuario cambia su dirección, la app guarda en el source y enseguida muestra el perfil leyendo de una réplica… que todavía tiene la dirección vieja. Las lecturas que deben ver una escritura reciente van al source. Las réplicas, para listados, búsquedas y reportes.`,
      },
      {
        type: "p",
        text: `Por defecto la replicación es **asíncrona**: el source confirma sin esperar a nadie, y si se cae justo después, las últimas transacciones pueden no haber llegado a ninguna réplica. La **semisíncrona** hace que el source espere a que al menos una réplica reciba el cambio antes de confirmarle al cliente: menos riesgo, a cambio de un poco más de demora en cada commit.`,
      },
      {
        type: "try",
        prompt: `Clasifica estas lecturas de una app de bancos: (1) el saldo que ves justo después de transferir, (2) el resumen mensual en PDF, (3) el buscador de sucursales. ¿Cuáles pueden ir a una réplica?`,
        answer: `La (2) y la (3) pueden ir a una réplica: unos segundos de atraso no cambian nada. La (1) debe ir al source, porque el usuario espera ver reflejada la transferencia que acaba de hacer.`,
      },
      { type: "h2", text: "Alta disponibilidad" },
      {
        type: "p",
        text: `Que una réplica tome el lugar del principal (un **failover**) puede ser manual o automático. MySQL trae **InnoDB Cluster**: un grupo de tres o más servidores con Group Replication, que elige nuevo principal solo si el actual cae, más MySQL Router, que envía las conexiones al principal del momento. En la nube, servicios como Amazon RDS o Cloud SQL ofrecen esto como una opción de configuración.`,
      },
      {
        type: "check",
        question: `Un equipo chico, sin especialistas en bases de datos, necesita que MySQL sobreviva a la caída de un servidor. ¿Qué es lo más razonable?`,
        options: [
          `Armar a mano un cluster con scripts propios de failover, para no depender de ningún proveedor externo.`,
          `Usar un servicio gestionado con alta disponibilidad entre zonas y practicar qué pasa en un failover.`,
          `Confiar en que el servidor no se va a caer y tener un \`mysqldump\` semanal por si acaso.`,
        ],
        answer: 1,
        explanation: `La alta disponibilidad hecha a mano es difícil de operar bien. Un servicio gestionado resuelve réplicas y failover, y al equipo le queda probar que su app se reconecta correctamente cuando ocurre.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Recorriste MySQL desde la primera tabla hasta la alta disponibilidad. La última lección junta los errores que más se repiten en equipos reales, para que los reconozcas por sus síntomas.`,
      },
    ],
    keyTakeaways: [
      `Las réplicas aplican el binlog del source: sirven para lecturas, backups y failover.`,
      `Usa GTID con \`SOURCE_AUTO_POSITION = 1\` para cambiar de source sin calcular posiciones.`,
      `El retraso existe: las lecturas que deben ver una escritura reciente van al source.`,
      `Para alta disponibilidad, InnoDB Cluster o un servicio gestionado, y practica el failover.`,
    ],
  },
  {
    slug: "mysql-errores-comunes",
    title: "Los errores más comunes con MySQL (y cómo evitarlos)",
    summary: "Repaso práctico: reconoce por sus síntomas los errores típicos de un equipo con MySQL, desde emojis rotos hasta deadlocks, y cómo resolverlos.",
    skillId: "mysql",
    level: "avanzado",
    minutes: 7,
    module: "En producción",
    objective: "reconocer por sus síntomas los errores típicos de un equipo con MySQL y saber qué lección los resuelve.",
    blocks: [
      {
        type: "p",
        text: `En un equipo real nadie te dice «este es un problema de collation». Te llega un mensaje: «no me deja registrarme», «la app está lenta desde ayer», «se duplicaron los pedidos». Esta lección de repaso junta los errores que más se repiten con MySQL para que los reconozcas por el síntoma y sepas por dónde empezar.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Es como la guía de síntomas de un botiquín: no reemplaza al médico, pero te dice si conviene un analgésico o ir a la guardia. Aquí, cada síntoma te lleva a la causa más probable y a la lección donde está la solución completa.`,
      },
      { type: "h2", text: "Errores de diseño" },
      {
        type: "compare",
        caption: `Síntomas frecuentes en el diseño de tablas`,
        columns: ["Causa probable", "Arreglo"],
        rows: [
          { label: "«Incorrect string value» con emojis", values: ["Tabla o conexión en utf8mb3", "utf8mb4 en tabla y driver"] },
          { label: "Los totales no cierran por centavos", values: ["Dinero en FLOAT o DOUBLE", "DECIMAL(12,2)"] },
          { label: "Horas corridas entre países", values: ["Fechas en hora local", "DATETIME en UTC"] },
          { label: "Pedidos de clientes que no existen", values: ["Faltan claves foráneas", "FOREIGN KEY con ON DELETE elegido"] },
        ],
      },
      {
        type: "check",
        question: `Un cliente se queja: «No me deja registrarme con Juan.Perez@mail.com porque dice que ya existe, pero yo nunca me registré». En la base hay \`juan.perez@mail.com\`. ¿Qué pasa?`,
        options: [
          `Un bug de la app que guarda emails al azar cuando dos personas se registran al mismo tiempo y se cruzan los datos.`,
          `La collation \`_ai_ci\` hace que ambos emails sean iguales para el \`UNIQUE\`: seguramente es la misma persona.`,
          `La tabla está dañada: el índice único quedó con entradas viejas que ya no existen y hay que reconstruirlo.`,
        ],
        answer: 1,
        explanation: `Para el \`UNIQUE\` con la collation por defecto, mayúsculas y acentos no cuentan. Para emails es lo deseado: es casi seguro la misma cuenta, y la app debería ofrecerle recuperar la contraseña.`,
      },
      { type: "h2", text: "Errores de consultas y concurrencia" },
      {
        type: "list",
        items: [
          `**Endpoint lento que antes andaba bien:** la tabla creció y falta un índice, o una función en el \`WHERE\` lo anula. Empieza por \`EXPLAIN\`.`,
          `**Listado cada vez más lento al paginar:** \`OFFSET\` grande. Pagina por cursor.`,
          `**Stock negativo o cupones usados de más:** leer y después escribir sin bloqueo. Usa \`UPDATE\` condicional o \`FOR UPDATE\`.`,
          `**«Deadlock found» cada tanto:** esperable; reintenta la transacción completa y ordena los accesos.`,
        ],
      },
      {
        type: "p",
        text: `Hay un patrón que se repite en varios de estos casos: transacciones que duran demasiado. Una transacción abierta mientras la app espera a un servicio externo mantiene bloqueos, frena migraciones y obliga a InnoDB a guardar versiones viejas. Mantenerlas cortas evita media lista de problemas.`,
      },
      {
        type: "try",
        prompt: `Síntoma: «Desde que agregamos la columna \`cupon\`, la tienda se cayó cinco minutos». La migración fue un \`ALTER TABLE\` simple. ¿Cuál es la causa más probable y qué cambiarías en el próximo despliegue?`,
        answer: `El \`ALTER\` esperó el metadata lock exclusivo detrás de una transacción larga, y todas las consultas nuevas se formaron detrás de él. En el próximo: \`SET SESSION lock_wait_timeout = 5\`, \`ALGORITHM = INSTANT\` y revisar \`information_schema.innodb_trx\` antes de migrar.`,
      },
      { type: "h2", text: "Errores de operación" },
      {
        type: "list",
        items: [
          `**La app usa \`root\`:** crea una cuenta con los privilegios justos y otra para migraciones.`,
          `**Consultas armadas concatenando texto:** consultas parametrizadas siempre.`,
          `**«Tenemos réplicas, no hacen falta backups»:** las réplicas copian también los borrados.`,
          `**Backups que nunca se restauraron:** simulacro periódico con tiempo medido.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `El error más caro suele ser el más simple: un \`UPDATE\` o \`DELETE\` sin \`WHERE\` ejecutado a mano en producción. Activa \`sql_safe_updates\`, ejecuta antes el \`SELECT\` equivalente y, si puedes, trabaja en una transacción para poder hacer \`ROLLBACK\` si el número de filas no es el esperado.`,
      },
      {
        type: "check",
        question: `El usuario actualiza su foto de perfil, recarga la página y ve la foto vieja. A los tres segundos aparece la nueva. ¿Qué es lo más probable?`,
        options: [
          `Que MySQL perdió el cambio y después lo recuperó desde el log de transacciones a los pocos segundos.`,
          `Que la página lee de una réplica con unos segundos de retraso: esa lectura debería ir al source.`,
          `Que falta un índice en la tabla de usuarios, y la búsqueda de la foto nueva tarda tres segundos.`,
        ],
        answer: 1,
        explanation: `El cambio se guardó bien en el source, pero la réplica tardó en recibirlo. Las lecturas que deben reflejar una escritura reciente del mismo usuario van al source.`,
      },
      { type: "h2", text: "Cierre" },
      {
        type: "p",
        text: `Terminaste la ruta. Ya puedes diseñar tablas en MySQL, escribir consultas rápidas y correctas con muchos usuarios a la vez y operar la base en producción con seguridad, backups y réplicas. El siguiente paso es practicar con los ejercicios de Forja y, si quieres comparar, recorrer la ruta de PostgreSQL.`,
      },
    ],
    keyTakeaways: [
      `Charset, tipo de dinero, zona horaria y claves foráneas explican la mayoría de los errores de diseño.`,
      `Lentitud: empieza por \`EXPLAIN\`; datos inconsistentes: revisa cómo se lee y se escribe en concurrencia.`,
      `Las transacciones cortas evitan bloqueos, migraciones trabadas y versiones viejas acumuladas.`,
      `Cuentas con permisos justos, consultas parametrizadas y backups probados son innegociables.`,
    ],
  },
];

export default lessons;
