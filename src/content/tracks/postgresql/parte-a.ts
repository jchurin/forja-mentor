import type { Lesson } from "../../types";

/**
 * PostgreSQL: "Primeros pasos", "Diseñar tablas que no se rompen" y el comienzo de "Consultar y modificar datos"
 * (lecciones 1–8). Plan: docs/curriculum/postgresql.md
 */
const lessons: Lesson[] = [
  // ───────────────────────────── Primeros pasos ─────────────────────────────
  {
    slug: "postgresql-que-es-y-por-que-elegirlo",
    title: "Qué es PostgreSQL y por qué tantos equipos lo eligen",
    summary: "Qué es un servidor de base de datos, qué problema resuelve PostgreSQL y cuándo conviene frente a una planilla o SQLite.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar qué es un servidor de base de datos y cuándo elegir PostgreSQL frente a una planilla o a SQLite.",
    blocks: [
      {
        type: "p",
        text: "Imagina que programaste una app de turnos para un consultorio. Al principio guardas los turnos en un archivo JSON. Funciona, hasta que dos pacientes reservan el mismo horario en el mismo segundo, el archivo queda a medio escribir porque se cortó la luz y, para saber cuántos turnos hubo en marzo, tienes que leer el archivo entero.",
      },
      {
        type: "p",
        text: "Esos tres problemas (escrituras al mismo tiempo, datos que no se pueden perder y preguntas rápidas sobre muchos datos) son exactamente lo que resuelve una base de datos. PostgreSQL es una de las más usadas del mundo.",
      },
      {
        type: "term",
        term: "Motor de base de datos",
        definition: "el programa que guarda los datos en disco, los protege y responde las preguntas que le haces. PostgreSQL, MySQL y SQLite son motores.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como el mostrador de un archivo municipal. Tú no entras a revolver las estanterías: le pides al empleado «dame los expedientes de marzo» y él sabe dónde están, no deja que dos personas modifiquen el mismo expediente a la vez y anota todo en un libro antes de tocar nada. Donde se rompe: PostgreSQL atiende a cientos de personas a la vez en milisegundos.",
      },
      { type: "h2", text: "Un servidor al que tu app le hace pedidos" },
      {
        type: "term",
        term: "Servidor y cliente",
        definition: "el servidor es el programa de PostgreSQL, siempre encendido, que custodia los datos. Un cliente es cualquier programa que se conecta a él para pedirle algo: tu app, una terminal o un programa de reportes.",
      },
      {
        type: "p",
        text: "Tu app nunca abre los archivos de la base. Se conecta al servidor por la red (aunque esté en la misma computadora), le manda un pedido escrito en **SQL**, el idioma de las bases relacionales, y recibe la respuesta. El servidor se encarga de que muchos clientes trabajen a la vez sin pisarse.",
      },
      {
        type: "diagram",
        caption: "Varios clientes hablan con un mismo servidor; solo el servidor toca los archivos en disco.",
        layout: "flow",
        nodes: [
          { label: "Tu app", sub: "envía SQL" },
          { label: "Servidor PostgreSQL", sub: "puerto 5432", highlight: true },
          { label: "Archivos en disco", sub: "solo los toca el servidor" },
        ],
      },
      {
        type: "check",
        question: "Tu API y un script de reportes leen la misma base al mismo tiempo. ¿Quién evita que se pisen?",
        options: [
          "Cada programa tiene que coordinarse con el otro antes de leer, con un aviso por la red.",
          "El servidor de PostgreSQL, que recibe los pedidos de ambos y los ordena.",
          "Nadie: dos programas no pueden usar la misma base a la vez, uno tiene que esperar.",
        ],
        answer: 1,
        explanation: "Ese es el trabajo del servidor: atiende a muchos clientes a la vez y garantiza que cada uno vea datos coherentes. Los clientes solo mandan pedidos.",
      },
      { type: "h2", text: "Por qué tantos equipos eligen PostgreSQL" },
      {
        type: "list",
        items: [
          "**Es gratis y de código abierto:** no pagas licencias y nadie puede cerrarlo de un día para otro.",
          "**Es muy confiable:** lleva décadas en bancos, gobiernos y tiendas online con mucho tráfico.",
          "**Va más allá del SQL básico:** tiene JSON, rangos de fechas, búsqueda de texto y extensiones.",
          "**Está en todas las nubes:** AWS, Google Cloud, Azure, Railway, Supabase o Neon te lo dan ya instalado.",
        ],
      },
      {
        type: "compare",
        caption: "Tres formas de guardar los datos de una app",
        columns: ["Planilla o archivo", "SQLite", "PostgreSQL"],
        rows: [
          { label: "Qué es", values: ["Un archivo que editas", "Una base dentro de un solo archivo", "Un servidor al que te conectas"] },
          { label: "Muchos usuarios escribiendo", values: ["Se pisan los cambios", "Uno escribe a la vez", "Cientos a la vez"] },
          { label: "Ideal para", values: ["Notas, prototipos", "Apps de celular, herramientas locales", "Apps web y APIs con usuarios reales"] },
        ],
      },
      {
        type: "try",
        prompt: "Elige dónde guardarías los datos en cada caso: (a) una app de notas que funciona sin internet en el celular, (b) la tienda online de una cadena de farmacias, (c) la lista de invitados de tu cumpleaños.",
        answer: "(a) SQLite: vive dentro de la app, no necesita servidor. (b) PostgreSQL: muchos clientes comprando a la vez y datos que no se pueden perder. (c) Una planilla alcanza y sobra. Elegir bien es usar la herramienta más simple que resuelve el problema.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Confusión típica: SQL y PostgreSQL no son lo mismo. SQL es el idioma; PostgreSQL es un motor que lo habla, con algunas palabras propias. Lo que aprendas de SQL te sirve en cualquier motor, pero lo específico de PostgreSQL (como `jsonb`) puede no existir en otros.",
      },
      { type: "h2", text: "Tu primera consulta" },
      {
        type: "p",
        text: "Cuando estés conectado (lo harás en la próxima lección), puedes preguntarle cosas al servidor aunque todavía no tengas tablas. Cada pedido de SQL termina en punto y coma:",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT version();        -- qué versión de PostgreSQL está corriendo
SELECT now();            -- fecha y hora actual del servidor
SELECT 2 + 3 AS suma;    -- una cuenta; AS le pone nombre a la columna`,
      },
      {
        type: "check",
        question: "Tu equipo usa PostgreSQL y un compañero dice: «si sé SQL, ya sé todo PostgreSQL». ¿Qué le responderías?",
        options: [
          "Tiene razón: PostgreSQL es solo otro nombre de SQL, así que lo que sabes alcanza para todo.",
          "SQL es la base común, pero PostgreSQL agrega tipos, funciones y una forma de operar propios.",
          "No sirve saber SQL, porque PostgreSQL usa otro idioma de consultas, parecido pero incompatible.",
        ],
        answer: 1,
        explanation: "PostgreSQL habla SQL estándar, así que ese conocimiento se aprovecha. Pero también tiene tipos como `jsonb`, índices especiales y su propia forma de manejar conexiones, permisos y mantenimiento.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es PostgreSQL. En la próxima lección lo vas a tener corriendo en tu computadora en un minuto, con Docker, y vas a conectarte con `psql`, la terminal oficial.",
      },
    ],
    keyTakeaways: [
      "Un motor de base de datos guarda datos, los protege y responde preguntas sobre ellos.",
      "PostgreSQL es un servidor: tu app se conecta y le manda pedidos en SQL.",
      "Conviene cuando hay muchos usuarios escribiendo y datos que no se pueden perder.",
      "SQL es el idioma; PostgreSQL es un motor que lo habla con extras propios.",
    ],
  },
  {
    slug: "postgresql-instalar-con-docker-y-psql",
    title: "Tu primer PostgreSQL: Docker y psql",
    summary: "Levanta PostgreSQL con Docker en un minuto, conéctate con psql y aprende los meta-comandos que vas a usar todos los días.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "levantar PostgreSQL con Docker, conectarte con `psql` y moverte con sus meta-comandos básicos.",
    blocks: [
      {
        type: "p",
        text: "Entras a un equipo nuevo y la app necesita PostgreSQL 18 para funcionar. Podrías instalarlo en tu sistema, pero después otro proyecto pide otra versión y empiezan los conflictos. La forma más común hoy es correrlo dentro de Docker: lo creas en un comando y lo borras sin dejar rastros.",
      },
      {
        type: "term",
        term: "Contenedor",
        definition: "un programa empaquetado con todo lo que necesita para funcionar, que corre aislado del resto de tu computadora. Docker es la herramienta más usada para crearlos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un food truck en lugar de construir un restaurante: llega equipado, lo estacionas, cocina, y cuando no lo necesitas se va. Si quieres otra versión, traes otro food truck. Lo que no debe irse con él son los ingredientes: para eso existe el volumen, que guarda los datos aparte.",
      },
      { type: "h2", text: "Levantar el servidor" },
      {
        type: "code",
        lang: "bash",
        code: `docker run --name pg-local \\
  -e POSTGRES_PASSWORD=clave-local \\
  -p 5432:5432 \\
  -v pgdata:/var/lib/postgresql \\
  -d postgres:18`,
        caption: "Crea un servidor PostgreSQL 18 que escucha en el puerto 5432 de tu computadora.",
      },
      {
        type: "list",
        items: [
          "`--name pg-local`: el nombre del contenedor, para referirte a él después.",
          "`-e POSTGRES_PASSWORD`: la contraseña del usuario administrador, que se llama `postgres`.",
          "`-p 5432:5432`: conecta el puerto 5432 de tu compu con el del contenedor. Es el puerto estándar de PostgreSQL.",
          "`-v pgdata:/var/lib/postgresql`: guarda los datos en un volumen llamado `pgdata`, así sobreviven si borras el contenedor.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Sin el `-v`, los datos viven dentro del contenedor y desaparecen al borrarlo. Además, desde la imagen de la versión 18 la carpeta a montar es `/var/lib/postgresql`; muchos tutoriales viejos usan `/var/lib/postgresql/data` y con imágenes nuevas eso da problemas.",
      },
      { type: "h2", text: "Conectarte con psql" },
      {
        type: "term",
        term: "psql",
        definition: "el cliente de terminal oficial de PostgreSQL. Escribes SQL, lo envías al servidor y ves la respuesta como tabla.",
      },
      {
        type: "p",
        text: "La imagen de Docker ya trae `psql`. Con `docker exec -it pg-local psql -U postgres` entras como el usuario `postgres`. Verás un indicador como `postgres=#`: la palabra es la base en la que estás y el `#` indica que eres administrador.",
      },
      {
        type: "p",
        text: "Además de SQL, `psql` entiende **meta-comandos**: órdenes que empiezan con barra invertida y que resuelve el propio `psql`, sin ir al servidor como SQL. No llevan punto y coma.",
      },
      {
        type: "code",
        lang: "text",
        code: `\\l              lista las bases de datos
\\c tienda       te cambia a la base "tienda"
\\dt             lista las tablas
\\d clientes     muestra columnas, índices y restricciones de una tabla
\\x              alterna la vista vertical (útil con filas anchas)
\\?              ayuda de todos los meta-comandos
\\q              sale de psql`,
      },
      {
        type: "check",
        question: "Escribes `SELECT now()` y presionas Enter. En lugar de la respuesta, el indicador cambia de `postgres=#` a `postgres-#`. ¿Qué pasó?",
        options: [
          "Se cayó el servidor y `psql` muestra ese indicador mientras intenta reconectarse.",
          "Falta el punto y coma: `psql` espera que termines la sentencia.",
          "Perdiste los permisos de administrador: el `#` cambió de forma para avisarte.",
        ],
        answer: 1,
        explanation: "El guion en el indicador significa «sigo esperando el resto». SQL termina con `;`. Escríbelo y presiona Enter: la consulta se ejecuta.",
      },
      { type: "h2", text: "La cadena de conexión" },
      {
        type: "term",
        term: "Cadena de conexión",
        definition: "una sola línea con todo lo necesario para conectarse: usuario, contraseña, dirección, puerto y base. Tu app la recibe casi siempre en una variable llamada `DATABASE_URL`.",
      },
      {
        type: "code",
        lang: "text",
        code: `postgresql://postgres:clave-local@localhost:5432/postgres
#            usuario  contraseña  host      puerto base`,
      },
      {
        type: "p",
        text: "La misma línea sirve para `psql` (`psql \"postgresql://...\"`), para tu app y para programas gráficos como pgAdmin o DBeaver. Cuando uses un servicio en la nube, te van a dar una cadena así para copiar.",
      },
      {
        type: "try",
        prompt: "Un servicio en la nube te da esta cadena: `postgresql://app:Xy7@db.ejemplo.com:6543/ventas`. ¿A qué servidor, puerto y base te conectarías, y con qué usuario?",
        answer: "Servidor `db.ejemplo.com`, puerto `6543` (no siempre es el 5432), base `ventas`, usuario `app` con contraseña `Xy7`. Por eso la cadena nunca se sube al repositorio: tiene la contraseña adentro.",
      },
      {
        type: "check",
        question: "Un compañero subió el archivo con `DATABASE_URL=postgresql://admin:Secreta1@prod.db...` al repositorio público. ¿Qué es lo más urgente?",
        options: [
          "Borrar el archivo en el próximo commit y listo, así deja de estar en el repositorio.",
          "Cambiar la contraseña de ese usuario cuanto antes, porque cualquiera pudo copiarla.",
          "Nada: sin saber SQL y sin la dirección exacta del servidor nadie puede usarla.",
        ],
        answer: 1,
        explanation: "Borrar el archivo no alcanza: queda en el historial y alguien pudo copiarlo. La contraseña está comprometida y hay que cambiarla. Las cadenas de conexión van en variables de entorno o en un gestor de secretos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes un servidor y sabes entrar. Antes de crear tablas, falta entender cómo organiza PostgreSQL las cosas por dentro: un servidor puede tener varias bases, y cada base varios esquemas.",
      },
    ],
    keyTakeaways: [
      "Docker levanta PostgreSQL en un comando; el volumen evita perder los datos.",
      "`psql` es la terminal oficial: SQL termina en `;` y los meta-comandos empiezan con barra invertida.",
      "`\\l`, `\\c`, `\\dt` y `\\d tabla` son los meta-comandos del día a día.",
      "La cadena de conexión tiene la contraseña: va en variables de entorno, nunca en el repositorio.",
    ],
  },
  {
    slug: "postgresql-bases-esquemas-y-tablas",
    title: "Bases, esquemas y tablas",
    summary: "Cómo organiza PostgreSQL tus datos: servidor, bases, esquemas y tablas, y por qué a veces dice que una tabla que creaste no existe.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "crear una base, un esquema y una tabla, y entender por qué a veces PostgreSQL dice que una tabla no existe.",
    blocks: [
      {
        type: "p",
        text: "Creaste la tabla `clientes`, la ves en una ventana y en otra `psql` te responde `relation \"clientes\" does not exist`. Es uno de los primeros sustos con PostgreSQL. Casi siempre la tabla existe: estás mirando en otra base, en otro esquema o la escribiste con mayúsculas. Para entenderlo hay que ver cómo se organiza todo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un edificio de oficinas. El edificio es el servidor. Cada empresa alquila un piso: son las bases de datos, separadas entre sí. Dentro de cada piso hay salas con nombre (los esquemas) y en las salas están los archivadores (las tablas). Para buscar un archivador tienes que saber en qué piso y en qué sala está.",
      },
      {
        type: "term",
        term: "Base de datos",
        definition: "un espacio separado dentro del servidor, con sus propias tablas. Una conexión entra a una sola base y no ve las tablas de las demás.",
      },
      {
        type: "term",
        term: "Esquema",
        definition: "una carpeta con nombre dentro de una base que agrupa tablas. Toda base trae uno llamado `public`, donde va todo si no dices otra cosa.",
      },
      { type: "h2", text: "Cómo se ve por dentro" },
      {
        type: "diagram",
        caption: "Un servidor tiene varias bases; cada base tiene esquemas, y los esquemas tienen tablas.",
        layout: "nested",
        root: {
          label: "Servidor PostgreSQL",
          sub: "también llamado clúster",
          children: [
            {
              label: "Base tienda",
              highlight: true,
              children: [
                { label: "Esquema public", sub: "clientes, pedidos" },
                { label: "Esquema reportes", sub: "ventas_mensuales" },
              ],
            },
            { label: "Base blog", sub: "otra app, otros datos" },
          ],
        },
      },
      {
        type: "p",
        text: "En PostgreSQL, a todo el servidor con sus bases se le llama **clúster**, aunque sea una sola máquina. Una regla práctica: una base por aplicación. Los esquemas sirven para ordenar dentro de una app grande, por ejemplo separar `ventas` de `inventario`.",
      },
      {
        type: "check",
        question: "Tienes las bases `tienda` y `blog` en el mismo servidor. Conectado a `tienda`, ejecutas `SELECT * FROM posts;` y `posts` está en `blog`. ¿Qué pasa?",
        options: [
          "Funciona, porque están en el mismo servidor y PostgreSQL busca la tabla en todas las bases.",
          "Da error: una conexión solo ve las tablas de la base a la que entró.",
          "Funciona solo si eres administrador, que puede leer cualquier base sin cambiar de conexión.",
        ],
        answer: 1,
        explanation: "Las bases están aisladas: cada conexión pertenece a una sola. Para leer `posts` tienes que conectarte a `blog` (`\\c blog`). Los esquemas, en cambio, sí se pueden combinar dentro de la misma base.",
      },
      { type: "h2", text: "Crear todo desde cero" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE DATABASE tienda;
\\c tienda

CREATE SCHEMA ventas;

CREATE TABLE ventas.clientes (
  id     bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre text NOT NULL,
  email  text NOT NULL
);

INSERT INTO ventas.clientes (nombre, email) VALUES ('Ana', 'ana@ejemplo.com');
SELECT * FROM ventas.clientes;`,
      },
      {
        type: "p",
        text: "`ventas.clientes` es el nombre completo: esquema, punto, tabla. La columna `id` se numera sola (lo verás en la próxima lección) y `NOT NULL` obliga a que siempre haya un valor. Si escribes solo `clientes`, PostgreSQL lo busca en los esquemas de una lista llamada `search_path`.",
      },
      {
        type: "term",
        term: "search_path",
        definition: "la lista de esquemas donde PostgreSQL busca una tabla cuando no le dices el esquema. Por defecto incluye `public`. Lo ves con `SHOW search_path;`.",
      },
      {
        type: "try",
        prompt: "Con la tabla de arriba creada, ejecutas `SELECT * FROM clientes;` y da error. Piensa dos formas distintas de arreglarlo.",
        answer: "Una: escribir el nombre completo, `ventas.clientes`. Otra: agregar el esquema a la lista de búsqueda con `SET search_path = ventas, public;`. Lo primero es más claro y no depende de la configuración de cada conexión.",
      },
      { type: "h2", text: "La trampa de las mayúsculas" },
      {
        type: "p",
        text: "PostgreSQL pasa a minúsculas todo nombre que no esté entre comillas dobles. `CREATE TABLE Clientes` crea `clientes`. Pero si una herramienta creó la tabla como `\"Clientes\"`, con comillas, ese nombre queda con mayúscula y tendrás que escribir siempre `\"Clientes\"`, con comillas.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "Convención que evita todo este lío: nombres en minúsculas, con guion bajo entre palabras (`detalle_pedidos`, `creado_en`) y nunca entre comillas.",
      },
      {
        type: "check",
        question: "Un ORM creó la tabla `\"OrderItems\"`. Escribes `SELECT * FROM OrderItems;` y dice que no existe. ¿Por qué?",
        options: [
          "Porque sin comillas PostgreSQL busca `orderitems`, en minúsculas, y la tabla se llama `OrderItems`.",
          "Porque las tablas con mayúsculas solo se pueden leer desde el ORM que las creó, no desde `psql`.",
          "Porque falta escribir el nombre de la base delante, como en `tienda.OrderItems`, para encontrarla.",
        ],
        answer: 0,
        explanation: "Sin comillas, el nombre se convierte a minúsculas. La tabla se creó con comillas y conserva las mayúsculas, así que hay que escribir `\"OrderItems\"`. Por eso conviene configurar el ORM para usar nombres en minúscula.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes dónde viven las tablas. Ahora toca diseñarlas bien, empezando por lo que más errores causa: elegir el tipo de dato de cada columna, en especial para dinero, fechas e identificadores.",
      },
    ],
    keyTakeaways: [
      "Un servidor (clúster) tiene bases aisladas; una conexión ve una sola base.",
      "Dentro de cada base, los esquemas agrupan tablas; por defecto todo va a `public`.",
      "Sin esquema, PostgreSQL busca la tabla en el `search_path`.",
      "Los nombres sin comillas pasan a minúsculas: usa siempre minúsculas con guion bajo.",
    ],
  },
  // ─────────────────────── Diseñar tablas que no se rompen ───────────────────────
  {
    slug: "postgresql-tipos-de-datos-esenciales",
    title: "Tipos de datos: dinero, fechas e identificadores",
    summary: "Elige bien cada columna: bigint con identity para ids, numeric para dinero, text para texto y timestamptz para fechas y horas.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas que no se rompen",
    objective: "elegir el tipo correcto para identificadores, dinero, texto y fechas en una tabla de PostgreSQL.",
    blocks: [
      {
        type: "p",
        text: "Una tienda guarda los precios en una columna de tipo «número con decimales» cualquiera. Un día el reporte de ventas da $1.299,9999999 en lugar de $1.300. En otra empresa, la columna `id` llega al número máximo que permite su tipo y la app deja de poder crear pedidos un viernes a la noche. Los dos problemas se evitan eligiendo bien el tipo de cada columna.",
      },
      {
        type: "term",
        term: "Tipo de dato",
        definition: "la clase de valor que acepta una columna: un número entero, un texto, una fecha… PostgreSQL rechaza lo que no encaja, así que el tipo también es una protección.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como los casilleros de un formulario en papel: en «fecha de nacimiento» hay cuadritos para día, mes y año, no un espacio libre. Si alguien escribe «el verano pasado», el formulario lo rechaza. Elegir el tipo es dibujar bien los casilleros.",
      },
      { type: "h2", text: "El dinero no va en números de punto flotante" },
      {
        type: "p",
        text: "Los tipos `real` y `double precision` guardan decimales de forma aproximada: son rápidos, pero no exactos. Para dinero, cantidades de stock con decimales o cualquier cosa que deba cerrar al centavo, se usa `numeric`, que guarda el número exacto.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT 0.1::double precision + 0.2::double precision;  -- 0.30000000000000004
SELECT 0.1::numeric + 0.2::numeric;                    -- 0.3`,
        caption: "`::tipo` convierte un valor a ese tipo. Con `numeric` la suma da exacto.",
      },
      {
        type: "term",
        term: "numeric(12, 2)",
        definition: "un número decimal exacto. El primer valor es la cantidad total de dígitos y el segundo, cuántos van después de la coma: hasta 9.999.999.999,99.",
      },
      {
        type: "check",
        question: "Vas a guardar el saldo de las billeteras virtuales de una fintech. ¿Qué tipo usas?",
        options: [
          "`double precision`, porque admite números muy grandes.",
          "`numeric(14, 2)`, porque el dinero tiene que sumar exacto.",
          "`text`, para guardar el número tal como lo escribe el usuario.",
        ],
        answer: 1,
        explanation: "Con punto flotante, sumar millones de movimientos acumula pequeños errores y el saldo deja de cuadrar. `numeric` es exacto. Y como texto no podrías sumar ni validar que sea un número.",
      },
      { type: "h2", text: "Una tabla con los tipos de todos los días" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE pedidos (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  codigo      uuid NOT NULL DEFAULT uuidv7(),
  total       numeric(12, 2) NOT NULL,
  pagado      boolean NOT NULL DEFAULT false,
  nota        text,
  creado_en   timestamptz NOT NULL DEFAULT now()
);`,
      },
      {
        type: "term",
        term: "Identity",
        definition: "una columna que PostgreSQL numera sola (1, 2, 3…) al insertar. `GENERATED ALWAYS AS IDENTITY` es la forma moderna; reemplaza a la antigua `serial`.",
      },
      {
        type: "list",
        items: [
          "`bigint` para ids: llega a nueve trillones. Con `integer` el tope ronda los 2.100 millones y hay apps que lo alcanzan.",
          "`uuid`: un código aleatorio largo, útil para mostrar en URLs sin revelar cuántos pedidos tienes. `uuidv7()` existe desde la 18; antes se usaba `gen_random_uuid()`.",
          "`text` para texto: no es más lento que `varchar(n)`. Limita el largo solo si es una regla de negocio.",
          "`DEFAULT` pone un valor cuando el `INSERT` no lo trae, como `now()` para la hora actual.",
        ],
      },
      { type: "h2", text: "Fechas: siempre con zona horaria" },
      {
        type: "p",
        text: "`timestamptz` guarda un instante exacto en el tiempo: internamente lo pasa a UTC y te lo muestra en la zona horaria de tu conexión. `timestamp` a secas guarda solo «día y hora» sin decir de dónde, y eso se vuelve un problema apenas tienes usuarios en dos países.",
      },
      {
        type: "compare",
        caption: "Qué tipo elegir para cada dato",
        columns: ["Usa", "Evita"],
        rows: [
          { label: "Identificador", values: ["`bigint` identity o `uuid`", "`integer` en tablas que crecen"] },
          { label: "Dinero", values: ["`numeric(p, s)`", "`real`, `double precision`, `money`"] },
          { label: "Momento en que pasó algo", values: ["`timestamptz`", "`timestamp` sin zona, o `text`"] },
          { label: "Fecha de calendario (cumpleaños)", values: ["`date`", "`timestamptz` con hora inventada"] },
          { label: "Sí / no", values: ["`boolean`", "`text` con 'S' y 'N'"] },
        ],
      },
      {
        type: "try",
        prompt: "Diseña los tipos para una tabla `turnos` de una clínica con sedes en Bogotá y Ciudad de México: id, paciente, inicio del turno, precio de la consulta y si fue cancelado.",
        answer: "`id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY`, `paciente text NOT NULL`, `inicio timestamptz NOT NULL` (dos zonas horarias: necesitas un instante exacto), `precio numeric(10, 2) NOT NULL`, `cancelado boolean NOT NULL DEFAULT false`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Cambiar el tipo de una columna en una tabla grande puede reescribir la tabla entera y bloquearla mientras tanto. Por eso conviene elegir bien desde el principio, sobre todo `bigint` en los ids.",
      },
      {
        type: "check",
        question: "Un servidor está configurado en UTC y un usuario de Lima (UTC-5) crea un pedido a las 21:00 de su hora en una columna `timestamptz`. ¿Qué ve un analista en Madrid que consulta con su zona horaria?",
        options: [
          "21:00, la hora que escribió el usuario, porque se guarda tal cual llegó.",
          "La hora equivalente en Madrid de ese mismo instante.",
          "Un error, porque las zonas horarias del servidor y del analista no coinciden.",
        ],
        answer: 1,
        explanation: "`timestamptz` guarda el instante exacto y lo muestra convertido a la zona de cada conexión. Lima y Madrid ven el mismo momento, cada uno en su hora local.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Los tipos rechazan valores del formato equivocado, pero no saben tus reglas de negocio: que el total no sea negativo o que no haya dos clientes con el mismo email. Para eso están las restricciones.",
      },
    ],
    keyTakeaways: [
      "El tipo de una columna es la primera protección: rechaza valores que no encajan.",
      "Ids con `bigint GENERATED ALWAYS AS IDENTITY`; dinero con `numeric`.",
      "Momentos con `timestamptz`, que guarda el instante exacto y lo muestra en tu zona.",
      "`text` no es más lento que `varchar(n)`; limita el largo solo por una regla real.",
    ],
  },
  {
    slug: "postgresql-restricciones-que-protegen-tus-datos",
    title: "Restricciones que protegen tus datos",
    summary: "NOT NULL, UNIQUE, CHECK y claves foráneas: haz que PostgreSQL rechace datos inválidos venga de donde venga el cambio.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas que no se rompen",
    objective: "escribir `NOT NULL`, `UNIQUE`, `CHECK` y claves foráneas, y decidir qué pasa con los pedidos cuando se borra un cliente.",
    blocks: [
      {
        type: "p",
        text: "Tu app valida que el precio no sea negativo antes de guardar. Pero un día alguien corre un script de importación que se saltea esa validación, y aparecen productos a $-500. O dos pedidos de un cliente que ya no existe. La app cambia, se reescribe y tiene bugs; los datos se quedan. Por eso las reglas importantes se escriben también en la base.",
      },
      {
        type: "term",
        term: "Restricción",
        definition: "una regla que PostgreSQL revisa en cada `INSERT` y `UPDATE`. Si un cambio la viola, la base lo rechaza con un error y no guarda nada.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el control de seguridad de un aeropuerto: no importa por qué puerta entraste ni qué aerolínea elegiste, todos pasan por el mismo detector. Las validaciones de tu app son como el aviso de la aerolínea («no lleves líquidos»): ayudan, pero el control es el que no deja pasar nada.",
      },
      { type: "h2", text: "Las cuatro reglas de todos los días" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE clientes (
  id     bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  email  text NOT NULL UNIQUE,
  pais   char(2) NOT NULL
);

CREATE TABLE pedidos (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  cliente_id  bigint NOT NULL REFERENCES clientes (id),
  total       numeric(12, 2) NOT NULL,
  estado      text NOT NULL DEFAULT 'pendiente',
  CONSTRAINT pedidos_total_ck CHECK (total >= 0),
  CONSTRAINT pedidos_estado_ck CHECK (estado IN ('pendiente', 'pagado', 'cancelado'))
);`,
      },
      {
        type: "list",
        items: [
          "`NOT NULL`: la columna siempre tiene valor. Úsalo por defecto y deja vacía solo la columna donde «no se sabe» tiene sentido.",
          "`UNIQUE`: no puede haber dos filas con el mismo valor, como dos clientes con el mismo email.",
          "`CHECK`: una condición que cada fila debe cumplir, como `total >= 0`.",
          "`PRIMARY KEY`: identifica cada fila; es `NOT NULL` y `UNIQUE` a la vez.",
        ],
      },
      {
        type: "term",
        term: "Clave foránea (FOREIGN KEY)",
        definition: "una columna que apunta a una fila de otra tabla. `REFERENCES clientes (id)` exige que cada `cliente_id` exista de verdad en `clientes`.",
      },
      {
        type: "check",
        question: "Con las tablas de arriba, un script intenta guardar un pedido con `cliente_id = 999`, pero ese cliente no existe. ¿Qué pasa?",
        options: [
          "Se guarda y queda un pedido huérfano, que después hay que limpiar a mano.",
          "PostgreSQL rechaza el `INSERT` por la clave foránea y no guarda nada.",
          "PostgreSQL crea automáticamente el cliente 999 con los datos vacíos para no perder el pedido.",
        ],
        answer: 1,
        explanation: "La clave foránea exige que el cliente exista. No importa si el cambio vino de la app, de un script o de la consola: la regla se aplica igual.",
      },
      { type: "h2", text: "¿Qué pasa cuando borras al padre?" },
      {
        type: "p",
        text: "Si un cliente tiene pedidos y lo borras, ¿qué debería pasar con ellos? Lo decides con `ON DELETE` en la clave foránea. La opción por defecto impide el borrado mientras haya pedidos; es la más segura.",
      },
      {
        type: "compare",
        caption: "Opciones de ON DELETE en una clave foránea",
        columns: ["Qué hace", "Cuándo usarla"],
        rows: [
          { label: "`RESTRICT` / sin indicar", values: ["Impide borrar al padre si tiene hijos", "Casi siempre: clientes y pedidos"] },
          { label: "`CASCADE`", values: ["Borra también a todos los hijos", "Partes de un todo: un pedido y sus líneas"] },
          { label: "`SET NULL`", values: ["Deja la columna del hijo vacía", "Vínculos opcionales: el vendedor que se fue"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "PostgreSQL crea un índice para `PRIMARY KEY` y `UNIQUE`, pero **no** para la columna que apunta con una clave foránea. Sin un índice en `pedidos (cliente_id)`, cada borrado de cliente recorre toda la tabla de pedidos. Créalo tú: `CREATE INDEX ON pedidos (cliente_id);`.",
      },
      {
        type: "try",
        prompt: "Tienes `facturas` y `lineas_factura` (cada línea pertenece a una factura). ¿Qué `ON DELETE` pondrías en `lineas_factura.factura_id`? ¿Y en `facturas.cliente_id`?",
        answer: "En las líneas, `ON DELETE CASCADE`: una línea sin su factura no tiene sentido. En `facturas.cliente_id`, el comportamiento por defecto (impedir el borrado): no quieres que borrar un cliente haga desaparecer sus facturas, que además suelen tener valor legal.",
      },
      { type: "h2", text: "Ponle nombre a tus reglas" },
      {
        type: "p",
        text: "Si no nombras una restricción, PostgreSQL inventa uno. Con `CONSTRAINT pedidos_total_ck`, el error dirá exactamente qué regla falló, y tu app puede traducirlo a un mensaje claro para el usuario, como «el total no puede ser negativo».",
      },
      {
        type: "check",
        question: "Tu app ya valida que el email no esté repetido antes de guardar. ¿Hace falta el `UNIQUE` en la base?",
        options: [
          "No: si la app ya lo valida antes de guardar, el `UNIQUE` es redundante y solo hace más lentos los `INSERT`.",
          "Sí: dos registros simultáneos pueden pasar la validación de la app a la vez, y solo la base lo impide de verdad.",
          "Solo si la tabla tiene más de un millón de filas, porque ahí la validación de la app se vuelve demasiado lenta.",
        ],
        answer: 1,
        explanation: "Dos pedidos simultáneos pueden preguntar «¿existe este email?», recibir «no» los dos y guardar ambos. El `UNIQUE` lo resuelve sin carreras porque lo verifica el servidor al guardar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hasta acá, cada dato tiene su columna. Pero ¿qué haces cuando cada producto tiene atributos distintos, como el talle de una remera y la memoria de un celular? PostgreSQL tiene una respuesta propia: `jsonb`.",
      },
    ],
    keyTakeaways: [
      "Las restricciones se aplican a todo cambio, venga de la app, de un script o de la consola.",
      "Usa `NOT NULL` por defecto y expresa tus reglas con `UNIQUE`, `CHECK` y claves foráneas.",
      "Decide `ON DELETE` a conciencia: impedir es lo seguro; `CASCADE` solo para partes de un todo.",
      "Crea tú el índice de cada columna con clave foránea; PostgreSQL no lo hace.",
    ],
  },
  {
    slug: "postgresql-jsonb-datos-flexibles",
    title: "JSONB: datos con forma variable",
    summary: "Guarda atributos que cambian de un registro a otro con jsonb, consúltalos con ->, ->> y @>, y aprende cuándo no usarlo.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas que no se rompen",
    objective: "guardar y consultar atributos variables con `jsonb`, y decidir cuándo un dato merece su propia columna.",
    blocks: [
      {
        type: "p",
        text: "Una tienda vende remeras, celulares y libros. La remera tiene talle y color; el celular, memoria y pantalla; el libro, autor y páginas. Crear una columna por cada atributo posible deja cientos de columnas casi siempre vacías. Crear una tabla por tipo de producto multiplica el trabajo cada vez que llega una categoría nueva.",
      },
      {
        type: "term",
        term: "JSON",
        definition: "un formato de texto para datos con forma de «clave: valor», por ejemplo `{\"talle\": \"M\", \"color\": \"azul\"}`. Es el formato que usan casi todas las APIs web.",
      },
      {
        type: "term",
        term: "jsonb",
        definition: "un tipo de columna de PostgreSQL que guarda JSON ya procesado, en un formato binario. Ocupa algo más al guardar, pero se consulta rápido y se puede indexar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Imagina una ficha de producto con casilleros fijos (nombre, precio) y un sobre pegado atrás donde va «todo lo demás». El sobre es flexible, pero buscar algo ahí dentro cuesta más que leer un casillero. Lo importante va en casilleros; lo variable, en el sobre.",
      },
      { type: "h2", text: "Guardar y leer" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE productos (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nombre     text NOT NULL,
  precio     numeric(12, 2) NOT NULL,
  atributos  jsonb NOT NULL DEFAULT '{}'
);

INSERT INTO productos (nombre, precio, atributos) VALUES
  ('Remera básica', 15000, '{"talle": "M", "color": "azul"}'),
  ('Celular X', 450000, '{"ram_gb": 8, "colores": ["negro", "plata"]}');

SELECT nombre, atributos->>'talle' AS talle
FROM productos;`,
      },
      {
        type: "p",
        text: "Hay dos flechas y se confunden mucho. `->` devuelve un pedazo de JSON (útil para seguir navegando). `->>` devuelve el valor como texto (útil para mostrarlo o compararlo). El celular no tiene talle, así que en esa fila aparece vacío (`NULL`).",
      },
      {
        type: "check",
        question: "Quieres los productos con más de 4 GB de RAM. ¿Qué condición funciona?",
        options: [
          "`WHERE atributos->'ram_gb' > 4.0`",
          "`WHERE (atributos->>'ram_gb')::int > 4`",
          "`WHERE atributos.ram_gb::int > 4`",
        ],
        answer: 1,
        explanation: "`->>` saca el valor como texto y `::int` lo convierte a número para poder compararlo con 4. Con `->` obtienes JSON, que no se compara con un número así, y la notación con punto no existe para `jsonb`.",
      },
      { type: "h2", text: "Buscar adentro: contención y claves" },
      {
        type: "code",
        lang: "sql",
        code: `-- ¿Contiene este pedazo de JSON?
SELECT nombre FROM productos WHERE atributos @> '{"color": "azul"}';

-- ¿Tiene esta clave?
SELECT nombre FROM productos WHERE atributos ? 'ram_gb';

-- ¿La lista de colores incluye "plata"?
SELECT nombre FROM productos WHERE atributos->'colores' ? 'plata';`,
      },
      {
        type: "p",
        text: "El operador `@>` se lee «contiene»: devuelve las filas cuyo JSON incluye el pedazo que le pasas. Es el más usado porque se puede acelerar con un índice especial (GIN), que verás en la parte de rendimiento. `?` pregunta si una clave existe.",
      },
      {
        type: "compare",
        caption: "¿Columna propia o dentro de jsonb?",
        columns: ["Columna propia", "Dentro de jsonb"],
        rows: [
          { label: "Lo filtras u ordenas seguido", values: ["Sí, va acá", "Solo si es poco frecuente"] },
          { label: "Necesita `NOT NULL`, `CHECK` o clave foránea", values: ["Sí: las restricciones son simples", "Difícil de validar"] },
          { label: "Cambia según el tipo de registro", values: ["Muchas columnas vacías", "Ideal"] },
          { label: "Viene de una API externa y no controlas su forma", values: ["Se rompe cuando cambia", "Ideal: lo guardas tal cual"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: usar `jsonb` para no pensar el diseño y meter todo ahí, incluido el precio o el `cliente_id`. Pierdes tipos, restricciones y claves foráneas, y las consultas se vuelven más lentas y difíciles de leer. Si un dato es importante para el negocio, merece una columna.",
      },
      {
        type: "try",
        prompt: "Guardas las respuestas del webhook de una pasarela de pagos. Cada respuesta trae `id_pago`, `monto`, `estado` y 30 campos más que cambian según el medio de pago. ¿Qué pondrías en columnas y qué en `jsonb`?",
        answer: "En columnas: `id_pago` (lo buscas siempre, puede ser `UNIQUE`), `monto` (`numeric`, lo sumas) y `estado` (lo filtras). La respuesta completa, con sus 30 campos variables, en una columna `jsonb`: queda para auditoría y para leer algún detalle cuando haga falta.",
      },
      {
        type: "check",
        question: "Un compañero propone `json` en lugar de `jsonb` «porque es lo mismo». ¿Qué le dices?",
        options: [
          "Es lo mismo; da igual cuál elijas, porque PostgreSQL los guarda y los consulta de la misma forma por dentro.",
          "`json` guarda el texto tal cual y lo procesa en cada consulta; `jsonb` se consulta más rápido y se puede indexar.",
          "`json` es más nuevo y reemplaza a `jsonb`, que queda solo por compatibilidad con versiones viejas de PostgreSQL.",
        ],
        answer: 1,
        explanation: "`json` solo conviene si necesitas conservar el texto exacto (espacios, orden de las claves). Para consultar, filtrar e indexar, `jsonb` es la opción correcta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "`jsonb` es uno de los tipos que hacen especial a PostgreSQL. Hay dos más que resuelven problemas reales con muy poco código: los arrays y los rangos, con los que puedes impedir que dos reservas se pisen.",
      },
    ],
    keyTakeaways: [
      "`jsonb` guarda datos con forma variable dentro de una tabla relacional.",
      "`->` devuelve JSON, `->>` devuelve texto; `@>` pregunta si contiene y `?` si existe una clave.",
      "Lo que filtras, sumas o necesita restricciones va en columnas propias.",
      "Prefiere `jsonb` sobre `json`: se consulta más rápido y se puede indexar.",
    ],
  },
  {
    slug: "postgresql-arrays-rangos-y-extensiones",
    title: "Arrays, rangos y reservas que no se pisan",
    summary: "Listas en una columna, rangos de fechas y una restricción de exclusión que impide reservas solapadas; además, qué son las extensiones.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas que no se rompen",
    objective: "usar arrays y rangos, e impedir reservas solapadas con una restricción de exclusión.",
    blocks: [
      {
        type: "p",
        text: "Un coworking alquila salas por hora. Dos personas reservan la sala 3 de 10:00 a 11:00 y de 10:30 a 12:00. La app debería impedirlo, pero si las dos reservas llegan al mismo tiempo, ambas pasan el control. Con PostgreSQL puedes hacer que la base rechace la segunda, siempre, con una línea.",
      },
      {
        type: "term",
        term: "Rango",
        definition: "un tipo que guarda un intervalo con inicio y fin, como «de las 10:00 a las 11:00». `tstzrange` es un rango de momentos y `daterange`, de días.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una agenda de papel donde cada turno es un bloque pintado. Ver si dos bloques se superponen es mirar si se tocan. Un rango es ese bloque, y PostgreSQL sabe compararlos como lo harías con la vista.",
      },
      { type: "h2", text: "Rangos: inicio, fin y solapamiento" },
      {
        type: "code",
        lang: "sql",
        code: `-- [ incluye el borde, ) lo excluye: de 10:00 hasta antes de 11:00
SELECT tstzrange('2026-05-10 10:00-03', '2026-05-10 11:00-03', '[)');

-- && pregunta «¿se solapan?»
SELECT tstzrange('2026-05-10 10:00-03', '2026-05-10 11:00-03', '[)')
    && tstzrange('2026-05-10 10:30-03', '2026-05-10 12:00-03', '[)');  -- true`,
      },
      {
        type: "p",
        text: "La convención `[)` es la más usada: incluye el inicio y excluye el fin. Así, un turno de 10 a 11 y otro de 11 a 12 no chocan, porque el primero termina justo antes de las 11. El `-03` indica la zona horaria del momento (UTC-3).",
      },
      {
        type: "check",
        question: "Con rangos `[)`, ¿chocan una reserva de 9:00 a 10:00 y otra de 10:00 a 11:00 en la misma sala?",
        options: [
          "Sí, las dos incluyen las 10:00, así que se superponen durante ese minuto.",
          "No: la primera excluye las 10:00, así que solo se tocan en el borde.",
          "Depende de la zona horaria del servidor, que decide dónde termina cada rango.",
        ],
        answer: 1,
        explanation: "El `)` del final excluye el borde: la primera reserva llega hasta «justo antes» de las 10:00. Por eso `[)` es ideal para turnos consecutivos.",
      },
      { type: "h2", text: "Que la base impida el choque" },
      {
        type: "term",
        term: "Extensión",
        definition: "un paquete que agrega tipos, funciones o índices a PostgreSQL. Se activa por base con `CREATE EXTENSION`. Muchas vienen incluidas; otras se instalan aparte.",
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
);`,
      },
      {
        type: "p",
        text: "La línea `EXCLUDE` se lee: «no puede haber dos filas con la **misma** sala (`=`) y periodos que se **solapen** (`&&`)». Si llega una reserva que choca, PostgreSQL responde `conflicting key value violates exclusion constraint` y no la guarda, aunque lleguen dos al mismo tiempo. La extensión `btree_gist` hace falta para combinar el `=` con el `&&`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Desde PostgreSQL 18 también existe `PRIMARY KEY (sala_id, periodo WITHOUT OVERLAPS)`, una forma estándar de decir lo mismo en una clave. `EXCLUDE` sigue siendo la forma más conocida y funciona en todas las versiones vigentes.",
      },
      {
        type: "list",
        items: [
          "`pg_trgm`: búsquedas de texto parecido, como «zapatila» que encuentra «zapatilla».",
          "`pg_stat_statements`: estadísticas de qué consultas tardan más. La verás en rendimiento.",
          "`postgis`: mapas, distancias y zonas geográficas.",
          "`pgvector`: búsqueda por similitud de embeddings, la base de muchas apps con IA.",
        ],
      },
      { type: "h2", text: "Arrays: una lista en una columna" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE articulos (
  id    bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  tags  text[] NOT NULL DEFAULT '{}'
);
INSERT INTO articulos (tags) VALUES (ARRAY['postgres', 'sql']);

SELECT id FROM articulos WHERE tags @> ARRAY['postgres'];  -- contiene
SELECT id FROM articulos WHERE 'sql' = ANY (tags);         -- alguno es igual`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un array sirve para listas chicas que siempre se leen juntas, como etiquetas. No lo uses para relacionar tablas (`autor_ids bigint[]`): PostgreSQL no puede verificar que esos ids existan. Para «muchos a muchos» usa una tabla intermedia con claves foráneas.",
      },
      {
        type: "try",
        prompt: "Un hotel quiere que una habitación no pueda reservarse dos veces para las mismas noches. ¿Qué tipo de rango y qué restricción usarías?",
        answer: "Un `daterange` (las noches son días de calendario, sin hora) y `EXCLUDE USING gist (habitacion_id WITH =, noches WITH &&)`, con la extensión `btree_gist` activada. Con `[)`, una salida el día 12 y una entrada el día 12 no chocan.",
      },
      {
        type: "check",
        question: "Tu app revisa si la sala está libre antes de guardar la reserva. ¿Por qué igual conviene la restricción `EXCLUDE`?",
        options: [
          "Porque hace la app más rápida: la base revisa la sala y la app ya no necesita consultar antes.",
          "Porque dos reservas simultáneas pueden ver la sala libre a la vez; solo la base lo impide de forma segura.",
          "Porque sin ella PostgreSQL no acepta columnas de rangos de tiempo en una tabla de reservas.",
        ],
        answer: 1,
        explanation: "Es el mismo problema de las carreras que con `UNIQUE`: dos pedidos leen «libre» al mismo tiempo y los dos guardan. La restricción se verifica al guardar, en el servidor, y uno de los dos falla.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya diseñas tablas sólidas. Ahora toca sacarles respuestas: en la próxima lección vas a combinar tablas y resumir ventas por grupo, el tipo de consulta que más se pide en cualquier empresa.",
      },
    ],
    keyTakeaways: [
      "Los rangos guardan intervalos; `&&` pregunta si dos se solapan y `[)` evita choques en los bordes.",
      "`EXCLUDE USING gist` hace que la base rechace reservas solapadas, aun si llegan a la vez.",
      "Las extensiones amplían PostgreSQL: `btree_gist`, `pg_trgm`, `postgis`, `pgvector`.",
      "Arrays para listas chicas; para relacionar tablas, una tabla intermedia con claves foráneas.",
    ],
  },
  // ─────────────────────── Consultar y modificar datos ───────────────────────
  {
    slug: "postgresql-joins-y-agregaciones",
    title: "Combinar y resumir: JOIN, GROUP BY y FILTER",
    summary: "Responde preguntas de negocio: une tablas con JOIN, resume por grupo con GROUP BY y calcula varias métricas a la vez con FILTER.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 9,
    module: "Consultar y modificar datos",
    objective: "responder preguntas de negocio que combinan dos o más tablas y suman o cuentan por grupo.",
    blocks: [
      {
        type: "p",
        text: "La dueña de una cadena de librerías te pregunta: «¿cuánto vendimos por sucursal este mes, y cuántas de esas ventas fueron con tarjeta?». La respuesta está repartida: las ventas están en una tabla y el nombre de la sucursal en otra. Hay que juntar las tablas y después resumir.",
      },
      {
        type: "term",
        term: "JOIN",
        definition: "une filas de dos tablas que coinciden en una columna, por ejemplo cada venta con la sucursal cuyo `id` es igual al `sucursal_id` de la venta.",
      },
      {
        type: "term",
        term: "GROUP BY",
        definition: "junta las filas que comparten un valor (por ejemplo, la misma sucursal) para calcular un total por cada grupo con funciones como `sum` o `count`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en tickets de caja tirados sobre una mesa. El JOIN es abrochar a cada ticket la tarjetita de su sucursal. El GROUP BY es armar una pila por sucursal. Las funciones de agregación son contar o sumar cada pila. Al final te queda una fila por pila, no un ticket por fila.",
      },
      { type: "h2", text: "Juntar y resumir" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT s.nombre          AS sucursal,
       count(*)          AS ventas,
       sum(v.importe)    AS facturado
FROM ventas v
JOIN sucursales s ON s.id = v.sucursal_id
WHERE v.vendido_en >= date_trunc('month', now())
GROUP BY s.nombre
ORDER BY facturado DESC;`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "`FROM ventas v JOIN sucursales s ON ...`: junta cada venta con su sucursal. `v` y `s` son apodos cortos para las tablas.",
          "`WHERE`: se queda con las ventas desde el primer día del mes actual (`date_trunc` recorta la fecha al inicio del mes).",
          "`GROUP BY s.nombre`: arma un grupo por sucursal.",
          "`count(*)` y `sum(...)`: cuentan y suman dentro de cada grupo; `ORDER BY` ordena el resultado.",
        ],
      },
      {
        type: "diagram",
        caption: "El orden en que PostgreSQL procesa la consulta, aunque la escribas empezando por SELECT.",
        layout: "flow",
        nodes: [
          { label: "FROM + JOIN", sub: "junta las tablas" },
          { label: "WHERE", sub: "filtra filas" },
          { label: "GROUP BY", sub: "arma los grupos", highlight: true },
          { label: "HAVING", sub: "filtra grupos" },
          { label: "SELECT + ORDER BY", sub: "calcula y ordena" },
        ],
      },
      {
        type: "check",
        question: "Quieres solo las sucursales que facturaron más de un millón. ¿Dónde va la condición `sum(v.importe) > 1000000`?",
        options: [
          "En el `WHERE`, junto a la fecha.",
          "En un `HAVING`, después del `GROUP BY`.",
          "En el `ORDER BY`, para que solo queden las primeras.",
        ],
        answer: 1,
        explanation: "`WHERE` filtra filas sueltas antes de agrupar, cuando todavía no existe la suma. `HAVING` filtra grupos, después de calcular los totales. Mira el diagrama: va justo después de `GROUP BY`.",
      },
      { type: "h2", text: "Varias métricas en una pasada: FILTER" },
      {
        type: "p",
        text: "Para «cuántas fueron con tarjeta» podrías hacer otra consulta. PostgreSQL tiene un atajo: `FILTER`, que aplica una condición solo a una función de agregación. Así calculas varias métricas en una sola pasada.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT s.nombre,
       count(*)                                        AS ventas,
       count(*) FILTER (WHERE v.medio = 'tarjeta')     AS con_tarjeta,
       sum(v.importe) FILTER (WHERE v.medio = 'tarjeta') AS facturado_tarjeta
FROM ventas v
JOIN sucursales s ON s.id = v.sucursal_id
GROUP BY s.nombre;`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "`JOIN` (o `INNER JOIN`) solo deja las filas que tienen pareja: una sucursal sin ventas no aparece. Si la necesitas en el reporte, usa `LEFT JOIN` desde `sucursales`, y cuenta con `count(v.id)` en lugar de `count(*)`, porque `count(*)` contaría la fila vacía como una venta.",
      },
      {
        type: "try",
        prompt: "Tienes `productos(id, nombre, categoria)` y `ventas(producto_id, cantidad, precio_unitario)`. ¿Cómo escribirías el importe de cada venta y por qué columna agruparías para obtener el ingreso por categoría?",
        answer: "El importe es `cantidad * precio_unitario`. Unes `ventas` con `productos` por `productos.id = ventas.producto_id`, agrupas por `productos.categoria` y sumas `sum(v.cantidad * v.precio_unitario)`. Es exactamente lo que vas a resolver en el ejercicio de práctica.",
      },
      {
        type: "check",
        question: "Haces `SELECT s.nombre, v.medio, sum(v.importe) FROM ... GROUP BY s.nombre;` y PostgreSQL da error. ¿Por qué?",
        options: [
          "Porque `v.medio` no está en el `GROUP BY` ni en una agregación, y cada grupo tiene varios medios distintos.",
          "Porque `sum` no funciona con `numeric`: hay que convertir `v.importe` a `integer` antes de sumar.",
          "Porque no se puede agrupar por texto, y `s.nombre` es una columna de texto; hay que agrupar por `s.id`.",
        ],
        answer: 0,
        explanation: "En un grupo de una sucursal hay ventas en efectivo y con tarjeta: PostgreSQL no sabe cuál mostrar. Agrégalo al `GROUP BY` (un grupo por sucursal y medio) o resúmelo con una función.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes leer y resumir datos. En la próxima lección vas a escribirlos: insertar, actualizar y el famoso upsert, «insértalo, o si ya existe, actualízalo», en una sola sentencia.",
      },
    ],
    keyTakeaways: [
      "`JOIN` une filas que coinciden; `GROUP BY` las junta para resumir cada grupo.",
      "`WHERE` filtra filas antes de agrupar; `HAVING` filtra grupos después.",
      "`FILTER (WHERE ...)` calcula varias métricas en una sola consulta.",
      "Para no perder filas sin pareja, `LEFT JOIN` y `count(columna)` en lugar de `count(*)`.",
    ],
    practice: ["postgresql-ingresos-por-categoria"],
  },
];

export default lessons;
