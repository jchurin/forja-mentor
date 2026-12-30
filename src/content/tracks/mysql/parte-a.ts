import type { Lesson } from "../../types";

/** MySQL (formato guiado): lecciones 1–8. Plan: docs/curriculum/mysql.md */
const lessons: Lesson[] = [
  // ───────────────────────── Primeros pasos ─────────────────────────
  {
    slug: "mysql-que-es-mysql",
    title: "Qué es MySQL y cómo funciona por dentro",
    summary: "Qué problema resuelve un servidor de base de datos como MySQL, cómo se reparten el trabajo la capa SQL y el motor InnoDB, y qué versión elegir.",
    skillId: "mysql",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es un servidor de base de datos, cómo se reparten el trabajo la capa SQL y el motor InnoDB, y qué versión de MySQL elegir.",
    blocks: [
      {
        type: "p",
        text: `Imagina una app de delivery que guarda los pedidos en un archivo de texto. Funciona con diez pedidos por día. Un viernes a la noche entran dos pedidos en el mismo segundo, la app escribe los dos a la vez y el archivo queda roto. Además, para saber cuánto vendió cada local hay que leer el archivo entero.`,
      },
      {
        type: "p",
        text: `Ese es el problema que resuelve una base de datos como MySQL: muchas personas leyendo y escribiendo al mismo tiempo, sin pisarse, sin perder datos si se corta la luz y con respuestas rápidas aunque haya millones de filas.`,
      },
      {
        type: "term",
        term: "Servidor de base de datos",
        definition: `un programa que está siempre encendido, guarda los datos y responde pedidos de otras aplicaciones. El de MySQL se llama \`mysqld\`.`,
      },
      {
        type: "term",
        term: "Cliente",
        definition: `cualquier programa que se conecta al servidor para pedirle algo: tu API, una herramienta gráfica o la consola \`mysql\`.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una biblioteca. Tú no entras al depósito: pides un libro en la ventanilla. El bibliotecario entiende tu pedido y decide cómo buscarlo, y el depósito tiene los libros ordenados para encontrarlos rápido. La analogía se queda corta en algo: MySQL atiende a cientos de personas a la vez, cada una por su propia ventanilla.`,
      },
      { type: "h2", text: "Dos capas: la que entiende y la que guarda" },
      {
        type: "p",
        text: `Por dentro, MySQL tiene dos partes. La **capa SQL** recibe tu consulta, revisa que esté bien escrita y decide el camino más rápido para resolverla. Debajo, un **motor de almacenamiento** se encarga de guardar y leer los datos del disco.`,
      },
      {
        type: "term",
        term: "InnoDB",
        definition: `el motor de almacenamiento que MySQL usa por defecto. Soporta transacciones, bloquea solo las filas que cambias y se recupera solo después de una caída.`,
      },
      {
        type: "diagram",
        caption: `El viaje de una consulta: tu app habla con la capa SQL y la capa SQL le pide los datos a InnoDB.`,
        layout: "flow",
        nodes: [
          { label: "Tu app", sub: "cliente" },
          { label: "Conexión", sub: "puerto 3306" },
          { label: "Capa SQL", sub: "entiende y planifica", highlight: true },
          { label: "InnoDB", sub: "guarda y lee", highlight: true },
          { label: "Disco" },
        ],
      },
      {
        type: "p",
        text: `Existen otros motores, como MyISAM o MEMORY, pero hoy casi no se usan. Para cualquier dato de un negocio la respuesta es InnoDB. Puedes ver los motores disponibles y la versión de tu servidor con estas consultas:`,
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT VERSION();   -- por ejemplo 8.4.x o 9.7.x
SHOW ENGINES;       -- InnoDB aparece como DEFAULT
SHOW DATABASES;     -- las bases que hay en este servidor`,
      },
      {
        type: "check",
        question: `En un proyecto heredado encuentras que la tabla \`pagos\` usa el motor MyISAM. ¿Qué conviene hacer?`,
        options: [
          `Nada: todos los motores guardan los datos igual de bien, solo cambia la velocidad de las lecturas.`,
          `Migrarla a InnoDB, porque MyISAM no tiene transacciones y puede quedar dañada después de una caída.`,
          `Pasarla al motor MEMORY para que sea más rápida, ya que los pagos se consultan todo el tiempo.`,
        ],
        answer: 1,
        explanation: `MyISAM no puede deshacer un pago a medias ni recuperarse bien de un corte. MEMORY pierde todo al reiniciar. Para datos de negocio, InnoDB: \`ALTER TABLE pagos ENGINE = InnoDB\`.`,
      },
      { type: "h2", text: "Qué versión usar" },
      {
        type: "p",
        text: `MySQL publica dos tipos de versiones. Las **LTS** reciben correcciones durante años sin cambios bruscos: son las que se usan en producción. Las de **innovación** traen novedades cada pocos meses y conviene usarlas para probar. A fines de 2026 conviven dos LTS: 8.4 y 9.7. Todo lo de esta ruta funciona en ambas.`,
      },
      {
        type: "term",
        term: "LTS",
        definition: `siglas en inglés de «soporte a largo plazo»: una versión que recibe arreglos de seguridad durante años sin cambiar su comportamiento.`,
      },
      {
        type: "compare",
        caption: `Dónde vas a encontrar MySQL en el trabajo`,
        columns: ["Cómo se usa", "Quién cuida el servidor"],
        rows: [
          { label: "En tu computadora", values: ["Para aprender y desarrollar", "Tú"] },
          { label: "En un servidor propio", values: ["Empresas con su propio equipo de infraestructura", "El equipo de la empresa"] },
          { label: "Servicio gestionado", values: ["Amazon RDS, Google Cloud SQL, Azure Database for MySQL", "El proveedor: backups, parches y réplicas"] },
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: `Vas a escuchar hablar de **MariaDB**. Nació como una copia de MySQL y por eso se parecen mucho, pero con los años se separaron en muchos detalles. Si tu empresa usa MariaDB, casi todo lo de esta ruta te sirve, pero verifica las diferencias en su documentación.`,
      },
      {
        type: "check",
        question: `Tu equipo va a lanzar una tienda online que tiene que funcionar varios años. ¿Qué versión de MySQL elegirías?`,
        options: [
          `La última versión de innovación, para tener siempre lo más nuevo.`,
          `Una versión LTS, porque recibe arreglos de seguridad sin cambios bruscos.`,
          `Cualquiera: todas las versiones se comportan igual y reciben los mismos arreglos.`,
        ],
        answer: 1,
        explanation: `Para producción se elige una LTS: recibes parches de seguridad sin que una actualización cambie el comportamiento de tu app. Las de innovación sirven para probar lo que vendrá.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes qué es MySQL y cómo está armado. En la próxima lección vas a tener tu propio servidor funcionando en minutos, con Docker, para practicar sin miedo a romper nada.`,
      },
    ],
    keyTakeaways: [
      `MySQL es un servidor que guarda datos y atiende a muchos clientes a la vez sin que se pisen.`,
      `La capa SQL entiende y planifica la consulta; el motor InnoDB guarda y lee los datos.`,
      `Usa InnoDB para todo dato de negocio; MyISAM no tiene transacciones.`,
      `En producción elige una versión LTS (8.4 o 9.7 a fines de 2026).`,
    ],
  },
  {
    slug: "mysql-instalar-y-conectarte",
    title: "Tu propio MySQL en minutos con Docker",
    summary: "Levanta un servidor MySQL en un contenedor, conéctate con el cliente mysql o una herramienta gráfica y guarda los datos en un volumen.",
    skillId: "mysql",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "levantar un servidor MySQL en un contenedor, conectarte con el cliente `mysql` y no perder los datos al reiniciarlo.",
    blocks: [
      {
        type: "p",
        text: `Para aprender MySQL necesitas un servidor donde practicar. Instalarlo directamente en tu computadora funciona, pero deja servicios corriendo, mezcla versiones y cuesta desinstalarlo. Lo que hacen la mayoría de los equipos es levantarlo dentro de un contenedor de Docker.`,
      },
      {
        type: "term",
        term: "Contenedor",
        definition: `un programa empaquetado con todo lo que necesita para funcionar, aislado del resto de tu computadora. Se crea y se borra con un comando.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Piensa en una carpa de camping: la armas en minutos, tiene todo adentro y cuando la desarmas el terreno queda como estaba. Lo que quieras conservar, como tu mochila, lo guardas aparte. En Docker, esa mochila se llama **volumen**.`,
      },
      { type: "h2", text: "Levantar el servidor" },
      {
        type: "p",
        text: `Con Docker instalado, este comando descarga la imagen oficial de MySQL 8.4 y la arranca. Si no conoces Docker, la ruta «Docker desde cero» de Forja te lo explica; aquí basta con copiar el comando.`,
      },
      {
        type: "code",
        lang: "bash",
        code: `docker run --name mysql-forja -d \\
  -e MYSQL_ROOT_PASSWORD=solo-para-practicar \\
  -p 127.0.0.1:3306:3306 \\
  -v mysql-datos:/var/lib/mysql \\
  mysql:8.4`,
      },
      {
        type: "list",
        items: [
          `\`--name mysql-forja\`: el nombre del contenedor, para referirte a él después.`,
          `\`-e MYSQL_ROOT_PASSWORD\`: la contraseña del usuario administrador, llamado \`root\`.`,
          `\`-p 127.0.0.1:3306:3306\`: abre el puerto 3306 solo para tu computadora, no para toda la red.`,
          `\`-v mysql-datos:/var/lib/mysql\`: guarda los datos en un volumen que sobrevive al contenedor.`,
        ],
      },
      {
        type: "term",
        term: "Puerto",
        definition: `un número que identifica a un programa dentro de una computadora, como el número de departamento en un edificio. MySQL escucha en el 3306.`,
      },
      {
        type: "check",
        question: `Creaste un contenedor de MySQL sin la opción \`-v\`, cargaste datos y después borraste el contenedor. ¿Qué pasa con los datos?`,
        options: [
          `Se guardan automáticamente en tu carpeta de usuario.`,
          `Se pierden, porque vivían dentro del contenedor.`,
          `Docker los guarda en la nube por unos días.`,
        ],
        answer: 1,
        explanation: `Sin volumen, los archivos de la base viven dentro del contenedor y desaparecen con él. Con \`-v\` quedan en un volumen que puedes reutilizar con un contenedor nuevo.`,
      },
      { type: "h2", text: "Conectarte con el cliente mysql" },
      {
        type: "p",
        text: `La imagen trae el cliente de consola \`mysql\`. Lo abres dentro del contenedor y escribes la contraseña cuando te la pide. Verás el aviso \`mysql>\`: ahí escribes SQL. Cada sentencia termina con punto y coma.`,
      },
      {
        type: "code",
        lang: "bash",
        code: `docker exec -it mysql-forja mysql -u root -p
# Ya dentro del cliente:
#   mysql> SELECT VERSION();
#   mysql> SHOW DATABASES;
#   mysql> exit`,
      },
      {
        type: "p",
        text: `Si prefieres algo visual, herramientas como MySQL Workbench, DBeaver o la extensión de bases de datos de tu editor se conectan con los mismos datos: host \`127.0.0.1\`, puerto \`3306\`, usuario \`root\` y la contraseña que elegiste.`,
      },
      {
        type: "try",
        prompt: `Levanta el contenedor, conéctate y ejecuta \`SHOW DATABASES;\`. Después detén el contenedor con \`docker stop mysql-forja\`, vuelve a arrancarlo con \`docker start mysql-forja\` y conéctate otra vez. ¿Qué bases ves?`,
        answer: `Verás bases que crea MySQL para funcionar, como \`mysql\`, \`information_schema\`, \`performance_schema\` y \`sys\`. No las borres: guardan usuarios, permisos y estadísticas. Al detener y arrancar el contenedor siguen ahí, porque detener no es borrar, y además los datos están en el volumen.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: usar \`root\` también para tu app. \`root\` puede borrar cualquier cosa del servidor. Aquí es solo para practicar; en la lección de usuarios vas a crear cuentas con los permisos justos. Tampoco publiques el puerto 3306 a toda la red: por eso el comando dice \`127.0.0.1\`.`,
      },
      {
        type: "check",
        question: `Tu app muestra el error «Can't connect to MySQL server on '127.0.0.1:3306'». ¿Qué revisas primero?`,
        options: [
          `Que el contenedor esté corriendo (\`docker ps\`) y que el puerto sea el correcto.`,
          `Que las tablas tengan clave primaria, porque sin ella MySQL rechaza las conexiones.`,
          `Que la consulta termine con punto y coma, ya que sin él la conexión se corta.`,
        ],
        answer: 0,
        explanation: `«Can't connect» significa que ni siquiera llegó al servidor: está apagado, escucha en otro puerto o algo lo bloquea. Las tablas y las consultas importan recién después de conectarse.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tienes un servidor propio y sabes conectarte. En la próxima lección creas tu primera base de datos, una tabla y tus primeras filas.`,
      },
    ],
    keyTakeaways: [
      `Un contenedor de Docker te da un MySQL descartable en minutos.`,
      `Usa un volumen (\`-v\`) para que los datos sobrevivan al contenedor.`,
      `Publica el puerto solo en \`127.0.0.1\` y no uses \`root\` para tu app.`,
      `El cliente \`mysql\` y las herramientas gráficas se conectan con host, puerto, usuario y contraseña.`,
    ],
  },
  {
    slug: "mysql-tu-primera-base-y-tabla",
    title: "Tu primera base de datos y tu primera tabla",
    summary: "Crea una base de datos y una tabla en MySQL, carga filas, consúltalas e inspecciona su estructura con SHOW y DESCRIBE.",
    skillId: "mysql",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear una base y una tabla, cargar filas, consultarlas e inspeccionar su estructura con `SHOW` y `DESCRIBE`.",
    blocks: [
      {
        type: "p",
        text: `Una panadería quiere vender por internet y necesita guardar su catálogo: nombre de cada producto y su precio. Tienes el servidor funcionando, pero está vacío. Antes de guardar un solo producto tienes que crear dónde guardarlo.`,
      },
      {
        type: "term",
        term: "Base de datos",
        definition: `un grupo de tablas con nombre dentro del servidor, normalmente una por aplicación. En MySQL también se le dice «schema»: son sinónimos.`,
      },
      {
        type: "term",
        term: "Tabla",
        definition: `una lista de filas que tienen todas las mismas columnas, como una planilla en la que cada columna tiene un tipo fijo: número, texto o fecha.`,
      },
      {
        type: "diagram",
        caption: `Un servidor tiene varias bases y cada base tiene sus tablas. Las apps distintas no mezclan sus tablas.`,
        layout: "nested",
        root: {
          label: "Servidor MySQL",
          sub: "mysql-forja",
          children: [
            { label: "Base tienda", highlight: true, children: [{ label: "productos", highlight: true }, { label: "clientes" }] },
            { label: "Base blog", children: [{ label: "articulos" }] },
          ],
        },
      },
      { type: "h2", text: "Crear la base y la tabla" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE DATABASE tienda;
USE tienda;

CREATE TABLE productos (
  id     INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL
);`,
      },
      {
        type: "p",
        text: `Línea por línea: \`CREATE DATABASE\` crea la base y \`USE\` la elige para lo que sigue. Después, la tabla tiene tres columnas. \`id\` es un número que MySQL asigna solo (\`AUTO_INCREMENT\`) y que identifica cada fila (\`PRIMARY KEY\`). \`nombre\` es texto de hasta 100 caracteres y \`precio\` un número exacto con dos decimales.`,
      },
      {
        type: "p",
        text: `\`NOT NULL\` significa «obligatorio»: si alguien intenta guardar un producto sin precio, MySQL lo rechaza. Es la primera forma de que la base cuide tus datos.`,
      },
      {
        type: "check",
        question: `Abres el cliente \`mysql\`, escribes \`SELECT * FROM productos;\` y recibes «ERROR 1046: No database selected». ¿Qué falta?`,
        options: [
          `Crear la tabla otra vez, porque MySQL la olvida cuando cierras el cliente.`,
          `Elegir la base con \`USE tienda;\` o escribir \`tienda.productos\`.`,
          `Reiniciar el servidor para que cargue la lista de bases que existen.`,
        ],
        answer: 1,
        explanation: `Cada conexión nueva empieza sin base elegida. Puedes elegirla con \`USE tienda;\` o nombrar la tabla completa como \`tienda.productos\`. La tabla sigue existiendo.`,
      },
      { type: "h2", text: "Cargar y leer filas" },
      {
        type: "code",
        lang: "sql",
        code: `INSERT INTO productos (nombre, precio)
VALUES ('Pan de campo', 2500.00),
       ('Medialunas x6', 3200.50);

SELECT id, nombre, precio
FROM productos
WHERE precio < 3000
ORDER BY nombre;`,
      },
      {
        type: "p",
        text: `El \`INSERT\` agrega dos filas en una sola sentencia y no menciona \`id\`: MySQL le da 1 a la primera y 2 a la segunda. El \`SELECT\` pide tres columnas, filtra con \`WHERE\` y ordena con \`ORDER BY\`. Si estas palabras te resultan nuevas, la ruta de SQL de Forja las explica con calma.`,
      },
      { type: "h2", text: "Mirar cómo está hecha una tabla" },
      {
        type: "p",
        text: `En un equipo real casi nunca creas las tablas tú: ya existen. Por eso es clave saber inspeccionarlas. Estas sentencias son propias de MySQL y las vas a usar todos los días:`,
      },
      {
        type: "code",
        lang: "sql",
        code: `SHOW TABLES;                 -- tablas de la base elegida
DESCRIBE productos;          -- columnas, tipos y si aceptan NULL
SHOW CREATE TABLE productos; -- la sentencia completa para recrearla`,
      },
      {
        type: "try",
        prompt: `Ejecuta \`SHOW CREATE TABLE productos;\` en tu servidor. Aparecen cosas que no escribiste. ¿Cuáles son y de dónde salen?`,
        answer: `Verás algo como \`ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci\`. Son valores por defecto del servidor: el motor InnoDB y la forma de guardar y comparar texto. En las próximas lecciones vas a ver por qué importan.`,
      },
      {
        type: "check",
        question: `Ejecutas \`INSERT INTO productos (nombre, precio) VALUES ('Torta', 9000);\` después de los dos productos anteriores. ¿Qué \`id\` recibe la torta?`,
        options: ["0", "3", "Ninguno: hay que escribir el id a mano."],
        answer: 1,
        explanation: `Con \`AUTO_INCREMENT\`, MySQL asigna el siguiente número disponible. Si alguna vez borras filas, los números no se reutilizan: puede haber huecos y eso es normal.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Usaste \`INT\`, \`VARCHAR\` y \`DECIMAL\` sin pensarlo mucho. En la próxima lección vas a ver por qué elegir bien el tipo de cada columna importa tanto, empezando por los números, el dinero y las fechas.`,
      },
    ],
    keyTakeaways: [
      `Un servidor tiene varias bases (o schemas) y cada base tiene sus tablas.`,
      `\`CREATE DATABASE\`, \`USE\` y \`CREATE TABLE\` preparan dónde guardar los datos.`,
      `\`AUTO_INCREMENT PRIMARY KEY\` da a cada fila un número único automático.`,
      `\`SHOW TABLES\`, \`DESCRIBE\` y \`SHOW CREATE TABLE\` te muestran cómo está hecha una tabla existente.`,
    ],
  },
  // ───────────────────────── Diseñar tablas ─────────────────────────
  {
    slug: "mysql-numeros-dinero-y-fechas",
    title: "Números, dinero y fechas: elegir bien el tipo",
    summary: "Cuándo usar INT, BIGINT, DECIMAL o FLOAT, por qué el dinero va en DECIMAL y cómo guardar fechas en UTC con DATETIME en MySQL.",
    skillId: "mysql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "elegir entre `INT`, `BIGINT`, `DECIMAL` y `FLOAT`, y entre `DATETIME` y `TIMESTAMP`, guardando las fechas en UTC.",
    blocks: [
      {
        type: "p",
        text: `Una tienda guarda los precios en una columna \`FLOAT\`. Un día, la consulta \`WHERE precio = 0.1\` no encuentra un producto que cuesta exactamente 0.1. Otro día, el reporte de ventas no suma lo mismo que la caja por unos centavos. Nadie escribió mal una consulta: el problema es el tipo de la columna.`,
      },
      {
        type: "term",
        term: "Tipo de dato",
        definition: `la clase de valor que acepta una columna (número entero, número con decimales, texto, fecha). Define qué se puede guardar, cuánto ocupa y cómo se compara.`,
      },
      { type: "h2", text: "Números enteros: elige el tamaño" },
      {
        type: "p",
        text: `MySQL tiene enteros de varios tamaños: \`TINYINT\`, \`SMALLINT\`, \`INT\` y \`BIGINT\`. Cuanto más grande, más espacio ocupa cada fila en el disco y en la memoria. \`INT\` llega a algo más de dos mil millones; \`BIGINT\`, a números astronómicos. Con \`UNSIGNED\` no hay negativos y el máximo positivo se duplica.`,
      },
      {
        type: "list",
        items: [
          `Para el \`id\` de tablas que crecen sin parar (pedidos, eventos): \`BIGINT UNSIGNED\`.`,
          `Para cantidades chicas, como el stock de un producto: \`INT\` alcanza de sobra.`,
          `\`BOOLEAN\` en MySQL es un alias de \`TINYINT(1)\`: guarda 0 o 1, pero acepta cualquier número chico.`,
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: `En tablas viejas verás \`INT(11)\`. Ese número entre paréntesis no limita nada: era un ancho de visualización y está obsoleto. Escribe simplemente \`INT\` o \`BIGINT\`.`,
      },
      { type: "h2", text: "Dinero: siempre DECIMAL" },
      {
        type: "term",
        term: "DECIMAL",
        definition: `un número con decimales exacto. \`DECIMAL(12,2)\` guarda hasta 12 dígitos, 2 de ellos después de la coma, sin redondeos escondidos.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `\`FLOAT\` y \`DOUBLE\` son como medir con una regla que tiene marcas cada tanto: guardan el valor más cercano que pueden, no el exacto. Para medir la temperatura de un sensor da igual. Para dinero, ese «casi» se acumula en cada suma y termina en centavos que no cierran.`,
      },
      {
        type: "check",
        question: `Vas a guardar el total de cada pedido de una tienda online. ¿Qué tipo eliges?`,
        options: [
          `\`FLOAT\`, porque ocupa menos.`,
          `\`DECIMAL(12,2)\`, porque es exacto.`,
          `\`VARCHAR(20)\`, guardando el número como texto.`,
        ],
        answer: 1,
        explanation: `\`DECIMAL\` guarda el valor exacto y suma sin errores de redondeo. \`FLOAT\` aproxima, y como texto no podrías sumar ni ordenar bien.`,
      },
      { type: "h2", text: "Fechas: DATETIME en UTC" },
      {
        type: "p",
        text: `Para fechas con hora, MySQL ofrece dos tipos. \`DATETIME\` guarda la fecha y la hora tal cual se la das. \`TIMESTAMP\` la convierte a la hora universal al guardar y a la zona de la conexión al leer, pero tiene un límite: no pasa del 19 de enero de 2038.`,
      },
      {
        type: "term",
        term: "UTC",
        definition: `la hora universal de referencia, sin horario de verano. Cada país se expresa como UTC más o menos horas; por ejemplo, Buenos Aires es UTC−3.`,
      },
      {
        type: "compare",
        caption: `Los dos tipos de fecha con hora`,
        columns: ["DATETIME", "TIMESTAMP"],
        rows: [
          { label: "Zona horaria", values: ["No la guarda: tú decides", "Convierte según la sesión"] },
          { label: "Fecha máxima", values: ["Año 9999", "19 de enero de 2038"] },
          { label: "Recomendación", values: ["Úsala, guardando en UTC", "Evítala en tablas nuevas"] },
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE pedidos (
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  total     DECIMAL(12,2) NOT NULL,
  pagado    BOOLEAN NOT NULL DEFAULT FALSE,
  creado_en DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
);

SET time_zone = '+00:00';  -- esta conexión trabaja en UTC`,
      },
      {
        type: "p",
        text: `\`DATETIME(3)\` guarda milisegundos, útil para ordenar eventos que ocurren en el mismo segundo. \`DEFAULT CURRENT_TIMESTAMP(3)\` pone la fecha actual si no la indicas. Y \`SET time_zone\` hace que esa hora actual sea UTC. Lo habitual es configurarlo en la conexión de la app y convertir a la hora local solo al mostrarla.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: guardar fechas en la hora local del servidor. Cuando la app atiende a Argentina, México y España, o cuando el servidor se muda de región, las horas dejan de cuadrar. Guarda en UTC y convierte al mostrar.`,
      },
      {
        type: "check",
        question: `Una app de suscripciones guarda la fecha de vencimiento de planes de 20 años contratados en 2026. ¿Qué tipo usas?`,
        options: [
          `\`TIMESTAMP\`, porque convierte la zona horaria solo y cubre cualquier fecha futura.`,
          `\`DATETIME\` guardando en UTC, porque \`TIMESTAMP\` no llega a 2046.`,
          `\`INT\`, guardando solo el año de vencimiento para que ocupe poco.`,
        ],
        answer: 1,
        explanation: `\`TIMESTAMP\` termina en enero de 2038, así que un vencimiento en 2046 no entra. \`DATETIME\` llega al año 9999; guardándolo en UTC evitas líos de zonas horarias.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Los números y las fechas ya no te van a sorprender. Falta el tipo que más problemas da en MySQL: el texto. En la próxima lección vas a ver por qué un emoji puede romper una inserción y cómo decide MySQL si dos palabras son iguales.`,
      },
    ],
    keyTakeaways: [
      `Usa \`BIGINT UNSIGNED\` para ids de tablas que crecen y \`INT\` para cantidades normales.`,
      `El dinero va siempre en \`DECIMAL\`; \`FLOAT\` y \`DOUBLE\` aproximan.`,
      `Prefiere \`DATETIME\` a \`TIMESTAMP\`, que no pasa de 2038.`,
      `Guarda las fechas en UTC y convierte a la hora local solo al mostrarlas.`,
    ],
  },
  {
    slug: "mysql-texto-utf8mb4-y-collations",
    title: "Texto sin sorpresas: utf8mb4 y collations",
    summary: "Por qué el utf8 de MySQL no guarda emojis, cómo configurar utf8mb4 y cómo la collation decide qué textos son iguales para un UNIQUE.",
    skillId: "mysql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "configurar `utf8mb4`, elegir una collation y predecir qué textos MySQL considera iguales.",
    blocks: [
      {
        type: "p",
        text: `Una usuaria escribe su nombre con un emoji de flor y la app responde «Incorrect string value». Otro usuario se llama Núñez y en la pantalla aparece «NÃºÃ±ez». Y un tercero no puede registrarse con \`Ana@mail.com\` porque «ya existe» \`ana@mail.com\`. Los tres problemas tienen que ver con cómo guarda y compara texto MySQL.`,
      },
      {
        type: "term",
        term: "Charset (juego de caracteres)",
        definition: `la lista de caracteres que una columna puede guardar y cómo se convierten en bytes. Define si entran acentos, letras de otros idiomas o emojis.`,
      },
      {
        type: "term",
        term: "Collation",
        definition: `las reglas para comparar y ordenar texto: si «José» es igual a «jose», si «a» va antes que «B», etcétera.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `El charset es el alfabeto que tienes disponible: qué letras puedes escribir. La collation es el reglamento del diccionario: cómo se ordenan esas letras y cuáles cuentan como la misma. Dos diccionarios pueden usar el mismo alfabeto y ordenar distinto.`,
      },
      { type: "h2", text: "La trampa del nombre utf8" },
      {
        type: "p",
        text: `Por razones históricas, lo que MySQL llamaba \`utf8\` en realidad es \`utf8mb3\`: guarda hasta 3 bytes por carácter. Los emojis y algunos caracteres de idiomas asiáticos necesitan 4, así que no entran. El UTF-8 completo se llama \`utf8mb4\` y es el valor por defecto en las versiones actuales.`,
      },
      {
        type: "compare",
        caption: `Los dos «utf8» de MySQL`,
        columns: ["utf8mb3 (el viejo «utf8»)", "utf8mb4"],
        rows: [
          { label: "Acentos y ñ", values: ["Sí", "Sí"] },
          { label: "Emojis", values: ["No: error al insertar", "Sí"] },
          { label: "Estado", values: ["Obsoleto", "Por defecto y recomendado"] },
        ],
      },
      {
        type: "p",
        text: `Ojo con dos cosas. Las tablas creadas hace años pueden seguir en \`utf8mb3\` o en \`latin1\`: revísalas con \`SHOW CREATE TABLE\`. Y la **conexión** también tiene charset: si tu app se conecta con otro, verás caracteres raros como «NÃºÃ±ez» aunque la tabla esté bien. Configura \`utf8mb4\` en el driver de tu app.`,
      },
      {
        type: "check",
        question: `Una tabla creada en 2015 rechaza los nombres con emojis. \`SHOW CREATE TABLE\` dice \`CHARSET=utf8\`. ¿Qué pasa?`,
        options: [
          `MySQL no admite emojis en ninguna configuración, así que hay que guardarlos como imágenes aparte.`,
          `Ese \`utf8\` es en realidad \`utf8mb3\`, sin lugar para caracteres de 4 bytes: hay que convertirla a \`utf8mb4\`.`,
          `La app tiene que borrar los emojis antes de guardar, porque ningún \`CHARSET\` de MySQL los representa bien.`,
        ],
        answer: 1,
        explanation: `El \`utf8\` histórico de MySQL guarda hasta 3 bytes por carácter. Convertir la tabla con \`ALTER TABLE clientes CONVERT TO CHARACTER SET utf8mb4\` lo resuelve.`,
      },
      { type: "h2", text: "Qué textos son iguales" },
      {
        type: "p",
        text: `La collation por defecto es \`utf8mb4_0900_ai_ci\`. Las letras finales explican cómo compara: \`ai\` significa que no distingue acentos y \`ci\`, que no distingue mayúsculas. Para ella, «José», «jose» y «JOSE» son el mismo texto. Si necesitas una comparación exacta, letra por letra, usa \`utf8mb4_bin\`.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE clientes (
  id     BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email  VARCHAR(255) NOT NULL,
  nombre VARCHAR(120) NOT NULL,
  cupon  VARCHAR(20) COLLATE utf8mb4_bin,   -- distingue mayúsculas
  UNIQUE KEY uk_email (email)
) DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci;

SELECT 'José' = 'jose';                     -- 1: son iguales`,
      },
      {
        type: "p",
        text: `Aquí \`UNIQUE KEY\` impide que dos clientes tengan el mismo email. Y como la collation no distingue mayúsculas, \`Ana@mail.com\` y \`ana@mail.com\` chocan: justo lo que quieres para emails. El cupón, en cambio, usa \`utf8mb4_bin\`, así que \`VERANO\` y \`verano\` son cupones distintos.`,
      },
      {
        type: "try",
        prompt: `En la tabla de arriba, ¿cuáles de estos inserts fallan por el \`UNIQUE\`? (1) \`ana@mail.com\`, (2) \`ANA@mail.com\`, (3) \`ána@mail.com\`, (4) \`ana2@mail.com\`. Insertas en ese orden.`,
        answer: `Fallan el (2) y el (3). Con \`utf8mb4_0900_ai_ci\`, «ANA» y «ána» se consideran iguales a «ana», así que chocan con el primero. El (4) es un texto distinto y entra.`,
      },
      { type: "h2", text: "VARCHAR, CHAR y TEXT" },
      {
        type: "list",
        items: [
          `\`VARCHAR(n)\`: texto de largo variable, hasta \`n\` caracteres. Es el tipo normal para nombres, emails y títulos.`,
          `\`CHAR(n)\`: largo fijo; sirve para códigos que siempre miden lo mismo, como un código de país.`,
          `\`TEXT\`: textos largos como descripciones. Solo se indexa una parte y tiene más limitaciones; úsalo cuando \`VARCHAR\` no alcance.`,
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: cambiar la collation de una columna sin pensar en el \`UNIQUE\`. Si pasas de \`utf8mb4_bin\` a \`_ai_ci\`, filas que antes eran distintas pueden volverse duplicadas y el \`ALTER TABLE\` falla. Busca los duplicados antes de cambiarla.`,
      },
      {
        type: "check",
        question: `Los códigos de descuento de tu tienda distinguen mayúsculas: \`ABC123\` y \`abc123\` son códigos distintos. La tabla usa la collation por defecto. ¿Qué haces?`,
        options: [
          `Nada: la collation por defecto ya distingue mayúsculas.`,
          `Definir esa columna con \`COLLATE utf8mb4_bin\`.`,
          `Guardar los códigos siempre en minúsculas, aunque se pierdan códigos.`,
        ],
        answer: 1,
        explanation: `La collation por defecto (\`_ai_ci\`) considera iguales \`ABC123\` y \`abc123\`. Con \`utf8mb4_bin\` la comparación es exacta, solo para esa columna.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya sabes guardar números, fechas y texto sin sorpresas. En la próxima lección vas a ver cómo hacer que MySQL rechace datos imposibles: pedidos de clientes que no existen, totales negativos o estados inventados.`,
      },
    ],
    keyTakeaways: [
      `El \`utf8\` histórico de MySQL es \`utf8mb3\` y no guarda emojis: usa siempre \`utf8mb4\`.`,
      `La conexión de tu app también tiene charset: configúrala en \`utf8mb4\`.`,
      `La collation decide qué textos son iguales; \`utf8mb4_0900_ai_ci\` ignora acentos y mayúsculas.`,
      `Un \`UNIQUE\` respeta la collation: con \`_ai_ci\`, \`Ana\` y \`ana\` son duplicados.`,
    ],
  },
  {
    slug: "mysql-claves-y-restricciones",
    title: "Claves y restricciones: que la base cuide tus datos",
    summary: "Define clave primaria, claves foráneas con ON DELETE y restricciones CHECK en MySQL, y aprende a leer los errores que producen.",
    skillId: "mysql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "definir clave primaria, claves foráneas con su `ON DELETE` y restricciones `CHECK`, e interpretar sus errores.",
    blocks: [
      {
        type: "p",
        text: `En la base de una tienda aparecen pedidos del cliente 9.817, que no existe. También hay un pedido con total negativo y otro con estado «pagadoo». La app «validaba todo», pero hubo un script de importación, un bug y un operador apurado. Si la regla vive solo en la app, tarde o temprano alguien la saltea.`,
      },
      {
        type: "callout",
        tone: "analogy",
        text: `Las restricciones son como el molinete del subte: no importa quién seas ni por dónde llegues, sin boleto no pasas. La validación en la app es el guardia que te pide el boleto en la entrada principal: útil, pero hay otras puertas.`,
      },
      { type: "h2", text: "Clave primaria y claves foráneas" },
      {
        type: "term",
        term: "Clave primaria (PRIMARY KEY)",
        definition: `la columna que identifica cada fila sin repetirse nunca y sin estar vacía, como el número de documento de una persona.`,
      },
      {
        type: "term",
        term: "Clave foránea (FOREIGN KEY)",
        definition: `una columna que debe coincidir con la clave primaria de otra tabla. Así, un pedido solo puede apuntar a un cliente que existe.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE pedidos (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  cliente_id BIGINT UNSIGNED NOT NULL,
  estado     VARCHAR(20) NOT NULL DEFAULT 'nuevo',
  total      DECIMAL(12,2) NOT NULL,
  CONSTRAINT fk_pedidos_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes (id) ON DELETE RESTRICT,
  CONSTRAINT ck_total CHECK (total >= 0),
  CONSTRAINT ck_estado CHECK (estado IN ('nuevo', 'pagado', 'enviado', 'cancelado'))
);`,
      },
      {
        type: "p",
        text: `La clave foránea dice: \`cliente_id\` tiene que existir en \`clientes.id\`. Los tipos deben coincidir; por eso ambas son \`BIGINT UNSIGNED\`. Las dos restricciones \`CHECK\` impiden totales negativos y estados fuera de la lista. Ponerles nombre (\`fk_...\`, \`ck_...\`) hace que los errores se entiendan.`,
      },
      {
        type: "term",
        term: "Restricción CHECK",
        definition: `una condición que cada fila debe cumplir para guardarse, por ejemplo \`total >= 0\`. MySQL la aplica de verdad desde la versión 8.0.16.`,
      },
      {
        type: "check",
        question: `Con la tabla de arriba, ejecutas \`INSERT INTO pedidos (cliente_id, total) VALUES (9817, 100);\` y el cliente 9817 no existe. ¿Qué pasa?`,
        options: [
          `Se guarda el pedido y queda huérfano hasta que alguien cree el cliente 9817.`,
          `MySQL lo rechaza con un error de clave foránea (1452) y no guarda nada.`,
          `MySQL crea automáticamente el cliente 9817 con los demás campos en \`NULL\`.`,
        ],
        answer: 1,
        explanation: `La clave foránea exige que el cliente exista. El error 1452 dice «a foreign key constraint fails» y nombra la restricción, en este caso \`fk_pedidos_cliente\`.`,
      },
      { type: "h2", text: "Qué pasa al borrar" },
      {
        type: "p",
        text: `Si borras un cliente que tiene pedidos, ¿qué debería pasar con ellos? La cláusula \`ON DELETE\` lo decide. No hay una respuesta universal: depende de qué significan los datos para el negocio.`,
      },
      {
        type: "compare",
        caption: `Opciones de ON DELETE y cuándo usarlas`,
        columns: ["Qué hace", "Ejemplo típico"],
        rows: [
          { label: "RESTRICT", values: ["Impide borrar el padre si tiene hijos", "Clientes con pedidos: no se borran"] },
          { label: "CASCADE", values: ["Borra los hijos junto con el padre", "Un carrito y sus ítems"] },
          { label: "SET NULL", values: ["Deja la columna hija en NULL", "Artículo cuyo autor se dio de baja"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: `Cuidado con \`CASCADE\`: un solo \`DELETE\` de un cliente puede borrar en cadena pedidos, pagos y facturas. Úsalo solo cuando los hijos no tienen sentido sin el padre. Y recuerda que las claves foráneas solo funcionan en InnoDB.`,
      },
      {
        type: "p",
        text: `Un detalle de MySQL: toda clave foránea necesita un índice en la columna hija. Si no lo creas, MySQL lo crea por ti. Ese índice además acelera la consulta más común: «todos los pedidos de este cliente».`,
      },
      {
        type: "try",
        prompt: `Diseña la restricción para la tabla \`items_carrito(id, carrito_id, producto_id, cantidad)\`. ¿Qué \`ON DELETE\` pondrías hacia \`carritos\` y cuál hacia \`productos\`? ¿Qué \`CHECK\` agregarías?`,
        answer: `Hacia \`carritos\`, \`ON DELETE CASCADE\`: si se borra el carrito, sus ítems ya no sirven. Hacia \`productos\`, \`ON DELETE RESTRICT\`: no deberías poder borrar un producto que alguien tiene en el carrito sin decidir antes qué hacer. Un buen \`CHECK\` es \`cantidad > 0\`.`,
      },
      {
        type: "check",
        question: `Tu equipo dice: «Ya validamos en la API que el total no sea negativo, el \`CHECK\` sobra». ¿Qué responderías?`,
        options: [
          `Es cierto: validar dos veces es tiempo perdido, y la API es el único lugar por donde entran los datos.`,
          `El \`CHECK\` protege también de scripts, importaciones y otros servicios que no pasan por la API.`,
          `El \`CHECK\` hace que la API sea más lenta en cada \`INSERT\`, así que mejor sacarlo y confiar en la API.`,
        ],
        answer: 1,
        explanation: `La API valida para dar buenos mensajes al usuario; la base valida para que ningún camino deje datos imposibles. Son complementarios, y el costo de un \`CHECK\` simple es mínimo.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Tus tablas ya rechazan datos imposibles. Pero no todo dato encaja en columnas fijas: un televisor tiene pulgadas y una remera, talle. En la próxima lección vas a ver cuándo conviene una columna JSON y cómo mantenerla rápida.`,
      },
    ],
    keyTakeaways: [
      `Toda tabla necesita una clave primaria; las claves foráneas impiden filas huérfanas.`,
      `\`ON DELETE\` decide qué pasa con los hijos: \`RESTRICT\`, \`CASCADE\` o \`SET NULL\`.`,
      `\`CHECK\` hace que la base rechace valores imposibles, vengan de donde vengan.`,
      `Nombra tus restricciones para que los errores digan qué regla se rompió.`,
    ],
  },
  {
    slug: "mysql-json-y-columnas-generadas",
    title: "JSON en MySQL: flexible, pero indexable",
    summary: "Cuándo usar una columna JSON en MySQL, cómo consultarla con ->> y cómo hacerla rápida con columnas generadas e índices multivalor.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "decidir cuándo usar una columna `JSON`, consultarla y hacerla rápida con columnas generadas e índices multivalor.",
    blocks: [
      {
        type: "p",
        text: `Un marketplace vende de todo. Un televisor tiene pulgadas y resolución; una remera, talle y color; una heladera, litros. Crear una columna por cada atributo posible deja tablas con cientos de columnas casi vacías. Para este caso, MySQL tiene un tipo \`JSON\`.`,
      },
      {
        type: "term",
        term: "JSON",
        definition: `un formato de texto para datos con estructura libre, como \`{"marca": "Acme", "talle": "M"}\`. MySQL valida que esté bien escrito y lo guarda en un formato interno rápido de leer.`,
      },
      { type: "h2", text: "Guardar y leer JSON" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE productos (
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre    VARCHAR(200) NOT NULL,
  atributos JSON NOT NULL
);

INSERT INTO productos (nombre, atributos)
VALUES ('Remera lisa', '{"marca": "Acme", "talle": "M", "tags": ["oferta"]}');

SELECT nombre, atributos->>'$.talle' AS talle
FROM productos;`,
      },
      {
        type: "p",
        text: `El operador \`->>\` extrae un valor del JSON como texto. \`$.talle\` es la ruta: «el campo talle desde la raíz». Si usas \`->\`, con una sola flecha, obtienes el valor todavía como JSON, con comillas incluidas. Al principio, quédate con \`->>\`.`,
      },
      {
        type: "check",
        question: `Escribes \`SELECT atributos->'$.marca' FROM productos;\` y ves \`"Acme"\`, con comillas. ¿Por qué?`,
        options: [
          `Porque guardaste mal el JSON: el valor quedó con comillas de más dentro del texto.`,
          `Porque \`->\` devuelve el valor como JSON; para obtener el texto sin comillas se usa \`->>\`.`,
          `Porque la columna debería ser \`VARCHAR\`; las columnas \`JSON\` siempre devuelven comillas.`,
        ],
        answer: 1,
        explanation: `\`->\` equivale a \`JSON_EXTRACT\` y devuelve JSON. \`->>\` además le quita las comillas y devuelve texto común, que es lo que casi siempre quieres al comparar o mostrar.`,
      },
      { type: "h2", text: "El problema: buscar dentro del JSON es lento" },
      {
        type: "p",
        text: `Buscar \`WHERE atributos->>'$.marca' = 'Acme'\` funciona, pero MySQL tiene que abrir el JSON de cada fila para mirar la marca. Con diez mil productos no se nota; con diez millones, sí. La solución es darle a MySQL un índice, y aparece una palabra nueva.`,
      },
      {
        type: "term",
        term: "Índice",
        definition: `una estructura ordenada que MySQL mantiene aparte para encontrar filas sin revisarlas todas, como el índice alfabético al final de un libro.`,
      },
      {
        type: "term",
        term: "Columna generada",
        definition: `una columna cuyo valor MySQL calcula solo a partir de otras columnas. Nadie la escribe; se actualiza sola y se puede indexar.`,
      },
      {
        type: "code",
        lang: "sql",
        code: `ALTER TABLE productos
  ADD COLUMN marca VARCHAR(80) AS (atributos->>'$.marca') STORED,
  ADD INDEX idx_marca (marca),
  ADD INDEX idx_tags ((CAST(atributos->'$.tags' AS CHAR(40) ARRAY)));

SELECT id, nombre FROM productos WHERE marca = 'Acme';
SELECT id, nombre FROM productos WHERE 'oferta' MEMBER OF (atributos->'$.tags');`,
      },
      {
        type: "p",
        text: `La columna \`marca\` copia la marca del JSON y tiene un índice normal. \`STORED\` significa que se calcula al escribir y se guarda; \`VIRTUAL\` la calcularía al leer, sin ocupar espacio en la fila. Ambas se pueden indexar.`,
      },
      {
        type: "p",
        text: `El segundo índice es un **índice multivalor**: indexa cada elemento del arreglo \`tags\`. Así, «productos con la etiqueta oferta» se resuelve con \`MEMBER OF\` sin revisar fila por fila.`,
      },
      {
        type: "diagram",
        caption: `La columna generada saca la marca del JSON y el índice la ordena: buscar por marca deja de revisar cada fila.`,
        layout: "flow",
        nodes: [
          { label: "atributos (JSON)", sub: "{\"marca\": \"Acme\", …}" },
          { label: "marca", sub: "columna generada", highlight: true },
          { label: "idx_marca", sub: "índice ordenado", highlight: true },
          { label: "WHERE marca = 'Acme'", sub: "búsqueda rápida" },
        ],
      },
      { type: "h2", text: "Cuándo no usar JSON" },
      {
        type: "callout",
        tone: "warning",
        text: `Error típico: meter todo en JSON «por las dudas». Lo que filtras, unes con otras tablas o validas siempre (precio, stock, cliente) va en columnas normales, con su tipo, sus claves foráneas y sus \`CHECK\`. JSON es para los atributos que de verdad varían de una fila a otra.`,
      },
      {
        type: "callout",
        tone: "tip",
        text: `Un pariente de este problema es \`ENUM\`, un tipo de MySQL para listas fijas como \`ENUM('nuevo','pagado')\`. Agregar valores obliga a un \`ALTER TABLE\` y ordena por posición, no alfabéticamente. Una tabla de catálogo o un \`VARCHAR\` con \`CHECK\` suelen envejecer mejor.`,
      },
      {
        type: "check",
        question: `En tu marketplace, todas las búsquedas filtran por \`precio\` y casi ninguna por \`voltaje\`. ¿Cómo lo modelas?`,
        options: [
          `Ambos dentro del JSON, para que la tabla sea flexible y no haga falta cambiar el esquema nunca.`,
          `\`precio\` como columna \`DECIMAL\` normal; \`voltaje\` dentro del JSON de atributos.`,
          `Ambos como columnas normales y además dentro del JSON, para tener una copia de cada uno.`,
        ],
        answer: 1,
        explanation: `El precio lo tienen todos los productos, se filtra siempre y necesita tipo exacto: columna normal. El voltaje solo existe para algunos productos: atributo en JSON. Duplicar datos en dos lugares invita a que dejen de coincidir.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Con esto termina el diseño de tablas. En el próximo módulo empiezas a sacarles información: primero, cómo combinar tablas y cómo encontrar lo que falta, como clientes que nunca compraron.`,
      },
    ],
    keyTakeaways: [
      `Usa \`JSON\` para atributos que varían entre filas, no para todo.`,
      `\`->>\` extrae un valor del JSON como texto; \`->\` lo devuelve como JSON.`,
      `Para buscar rápido dentro del JSON, crea una columna generada e indéxala.`,
      `Los índices multivalor con \`MEMBER OF\` sirven para buscar dentro de arreglos.`,
    ],
  },
  // ───────────────────────── Consultar y modificar ─────────────────────────
  {
    slug: "mysql-joins-y-anti-joins",
    title: "Combinar tablas: JOIN y las filas sin pareja",
    summary: "Une tablas con INNER y LEFT JOIN, encuentra clientes sin pedidos con NOT EXISTS y evita las trampas de NOT IN y del filtro en el WHERE.",
    skillId: "mysql",
    level: "intermedio",
    minutes: 8,
    module: "Consultar y modificar",
    objective: "unir tablas, encontrar filas sin pareja con `LEFT JOIN` o `NOT EXISTS` y evitar las trampas de `NOT IN` y del filtro en el `WHERE`.",
    practice: ["mysql-clientes-sin-pedidos-pagados"],
    blocks: [
      {
        type: "p",
        text: `El equipo de marketing quiere mandar un cupón a los clientes que todavía no pagaron ningún pedido. Los clientes están en una tabla y los pedidos en otra. La pregunta no es «qué hay» sino «qué falta», y es de las que más errores producen en SQL.`,
      },
      {
        type: "term",
        term: "JOIN",
        definition: `una operación que combina filas de dos tablas según una condición, por ejemplo cada pedido con su cliente por \`pedidos.cliente_id = clientes.id\`.`,
      },
      { type: "h2", text: "INNER y LEFT JOIN" },
      {
        type: "p",
        text: `\`INNER JOIN\` devuelve solo los pares que coinciden: un cliente sin pedidos no aparece. \`LEFT JOIN\` conserva todas las filas de la tabla de la izquierda y, cuando no hay pareja, completa las columnas de la derecha con \`NULL\`.`,
      },
      {
        type: "term",
        term: "LEFT JOIN",
        definition: `un join que muestra todas las filas de la primera tabla, tengan o no pareja en la segunda. Donde no hay pareja, las columnas de la segunda quedan en \`NULL\`.`,
      },
      {
        type: "compare",
        caption: `Clientes Ana (2 pedidos), Beto (0) y Caro (1)`,
        columns: ["INNER JOIN", "LEFT JOIN"],
        rows: [
          { label: "Ana", values: ["2 filas", "2 filas"] },
          { label: "Beto", values: ["No aparece", "1 fila con pedido en NULL"] },
          { label: "Caro", values: ["1 fila", "1 fila"] },
        ],
      },
      {
        type: "check",
        question: `Quieres un listado de todos los clientes con la cantidad de pedidos de cada uno, incluidos los que tienen cero. ¿Qué join usas?`,
        options: [
          `\`INNER JOIN\`, porque es el más rápido y también cuenta a los clientes sin pedidos.`,
          `\`LEFT JOIN\` desde \`clientes\` hacia \`pedidos\`, contando con \`COUNT(p.id)\`.`,
          `Ningún join: alcanza con \`SELECT * FROM pedidos\` y contar las filas en la app.`,
        ],
        answer: 1,
        explanation: `Con \`INNER JOIN\`, los clientes sin pedidos desaparecen. \`LEFT JOIN\` los conserva y \`COUNT(p.id)\` cuenta 0 para ellos, porque \`COUNT\` de una columna ignora los \`NULL\`.`,
      },
      { type: "h2", text: "Encontrar lo que falta: el anti-join" },
      {
        type: "term",
        term: "Anti-join",
        definition: `una consulta que devuelve las filas de una tabla que no tienen pareja en otra, como «clientes que nunca compraron».`,
      },
      {
        type: "code",
        lang: "sql",
        code: `-- Opción 1: LEFT JOIN y quedarse con los que no tienen pareja
SELECT c.id, c.nombre
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
WHERE p.id IS NULL;

-- Opción 2: NOT EXISTS, que se lee casi como la pregunta
SELECT c.id, c.nombre
FROM clientes c
WHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);`,
      },
      {
        type: "p",
        text: `Las dos dan el mismo resultado y MySQL suele ejecutarlas de forma parecida. \`NOT EXISTS\` se lee como la pregunta: «clientes para los que no existe un pedido». Muchos equipos la prefieren por claridad.`,
      },
      {
        type: "callout",
        tone: "warning",
        text: `Trampa 1: \`WHERE c.id NOT IN (SELECT cliente_id FROM pedidos)\` parece equivalente, pero si la subconsulta devuelve un solo \`NULL\`, el resultado queda vacío. \`x NOT IN (1, NULL)\` nunca es verdadero. \`NOT EXISTS\` no tiene ese problema.`,
      },
      { type: "h2", text: "La trampa del filtro en el WHERE" },
      {
        type: "p",
        text: `Ahora la pregunta real de marketing: clientes sin pedidos **pagados**. Si escribes el \`LEFT JOIN\` y agregas \`WHERE p.estado = 'pagado'\`, las filas con \`NULL\` no cumplen la condición y desaparecen: tu \`LEFT JOIN\` se convirtió, sin avisar, en un \`INNER JOIN\`.`,
      },
      {
        type: "p",
        text: `La regla: las condiciones sobre la tabla de la derecha de un \`LEFT JOIN\` van en el \`ON\`, que decide qué cuenta como pareja. El \`WHERE\` se aplica después, sobre el resultado ya combinado. Con \`NOT EXISTS\`, la condición simplemente va dentro de la subconsulta.`,
      },
      {
        type: "try",
        prompt: `Reescribe la opción 1 del código para que devuelva los clientes sin ningún pedido con estado \`pagado\` (incluidos los que no tienen pedidos). ¿Dónde va \`p.estado = 'pagado'\`?`,
        answer: `En el \`ON\`: \`LEFT JOIN pedidos p ON p.cliente_id = c.id AND p.estado = 'pagado'\`, y el \`WHERE p.id IS NULL\` se mantiene. Así, «pareja» significa «pedido pagado», y quedan los clientes que no tienen ninguno.`,
      },
      {
        type: "callout",
        tone: "info",
        text: `MySQL no tiene \`FULL OUTER JOIN\`: si lo necesitas, se arma con un \`LEFT JOIN\` unido por \`UNION\` a un \`RIGHT JOIN\`. Y para combinar tablas rápido, MySQL busca un índice en la columna de unión; si no lo hay, usa un hash join, que arma una tabla temporal en memoria.`,
      },
      {
        type: "check",
        question: `Un compañero escribe \`LEFT JOIN pedidos p ON p.cliente_id = c.id WHERE p.estado = 'pagado' OR p.id IS NULL\` para «clientes sin pedidos pagados». ¿Funciona?`,
        options: [
          `Sí, es la forma correcta: el \`OR p.id IS NULL\` suma a los clientes sin pedidos y el resto queda filtrado.`,
          `No: un cliente con un pedido pagado y otro cancelado aparece por el cancelado, aunque sí pagó.`,
          `No, porque \`OR\` no se puede usar en el \`WHERE\` de una consulta con \`LEFT JOIN\`; MySQL da error de sintaxis.`,
        ],
        answer: 1,
        explanation: `La condición se evalúa fila por fila después del join, no por cliente. Para preguntas de «no tiene ninguno que…», usa \`NOT EXISTS\` o pon la condición en el \`ON\` y filtra con \`IS NULL\`.`,
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: `Ya puedes combinar tablas y encontrar lo que falta. En la próxima lección vas a escribir consultas por pasos, con nombre, y a generar series como los días de un mes para que un reporte no tenga huecos.`,
      },
    ],
    keyTakeaways: [
      `\`INNER JOIN\` muestra solo lo que coincide; \`LEFT JOIN\` conserva todas las filas de la izquierda.`,
      `Para «lo que falta», usa \`NOT EXISTS\` o \`LEFT JOIN … WHERE derecha.id IS NULL\`.`,
      `Evita \`NOT IN\` con subconsultas que pueden devolver \`NULL\`.`,
      `Las condiciones sobre la tabla derecha de un \`LEFT JOIN\` van en el \`ON\`, no en el \`WHERE\`.`,
    ],
  },
];

export default lessons;
