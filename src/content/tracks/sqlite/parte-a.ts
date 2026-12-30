import type { Lesson } from "../../types";

/** SQLite: Primeros pasos y Diseñar tablas (lecciones 1–7). Ver docs/curriculum/sqlite.md */
const lessons: Lesson[] = [
  {
    slug: "sqlite-que-es-una-base-embebida",
    title: "Qué es SQLite: una base de datos en un archivo",
    summary: "SQLite no es un servidor: es una biblioteca dentro de tu programa que lee y escribe un solo archivo. Entiende qué cambia eso.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "explicar en qué se diferencia SQLite de una base cliente-servidor como PostgreSQL y qué significa que sea «embebida».",
    blocks: [
      {
        type: "p",
        text: "Estás haciendo una app de notas para el teléfono. Necesitas guardar cientos de notas, buscarlas por fecha y no perder nada si la app se cierra de golpe. Instalar un servidor de base de datos dentro de cada teléfono suena absurdo. ¿Cómo lo resuelven las apps que usas todos los días?",
      },
      {
        type: "p",
        text: "La mayoría usa **SQLite**. Está en tu teléfono, en tu navegador, en muchas apps de escritorio y en millones de servidores. Es el motor de base de datos más usado del mundo, y funciona de una forma muy distinta a la que quizás conoces.",
      },
      {
        type: "term",
        term: "Base de datos cliente-servidor",
        definition: "un programa aparte (el servidor, como PostgreSQL o MySQL) que guarda los datos; tu app le manda consultas por la red y espera la respuesta.",
      },
      { type: "h2", text: "Una biblioteca, no un servidor" },
      {
        type: "p",
        text: "SQLite no es un programa que corre por su cuenta. Es una **biblioteca**: código que se incluye dentro de tu propia app. Cuando haces una consulta, es tu programa el que lee el archivo, busca las filas y te las devuelve. No hay red de por medio ni otro proceso al que esperar.",
      },
      {
        type: "term",
        term: "Base de datos embebida",
        definition: "una base de datos que vive dentro de tu programa, como una pieza más de él, en lugar de correr como un servidor aparte.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la diferencia entre pedir comida a un restaurante y tener tu propia cocina. Con PostgreSQL haces el pedido por teléfono (la red) y esperas. Con SQLite la cocina está en tu casa: abres el refrigerador y listo. La analogía se rompe en algo importante: tu cocina tiene un solo cocinero que escribe a la vez, como verás más adelante.",
      },
      {
        type: "diagram",
        caption: "Arriba, la app habla con un servidor por la red. Abajo, SQLite está dentro de la app y lee el archivo directamente.",
        layout: "flow",
        nodes: [
          { label: "Tu app", sub: "con SQLite adentro", highlight: true },
          { label: "Biblioteca SQLite", sub: "analiza y ejecuta el SQL" },
          { label: "tienda.db", sub: "un archivo en el disco" },
        ],
      },
      {
        type: "check",
        question: "Tu app usa SQLite y haces `SELECT * FROM notas`. ¿Quién lee el archivo de la base?",
        options: [
          "Un servidor de SQLite que corre en segundo plano en la computadora.",
          "Tu propia app, a través de la biblioteca SQLite que lleva incluida.",
          "Un servicio en la nube de SQLite al que se conecta la app.",
        ],
        answer: 1,
        explanation: "No hay servidor: la biblioteca es parte de tu programa. Por eso no hay que instalar, arrancar ni configurar nada aparte, y una consulta simple tarda muy poco.",
      },
      { type: "h2", text: "Toda la base en un solo archivo" },
      {
        type: "p",
        text: "Las tablas, los índices y todo lo demás viven en **un único archivo**, por ejemplo `notas.db`. Ese archivo funciona igual en Windows, macOS, Linux, Android o iOS. Puedes mandarlo por correo y abrirlo en otra máquina.",
      },
      {
        type: "list",
        items: [
          "**Sin configuración:** abrir una conexión es abrir el archivo; si no existe, se crea.",
          "**Transacciones seguras:** si se corta la luz a mitad de un cambio, al reabrir la base queda como antes del cambio, nunca a medias.",
          "**Muy estable:** el formato del archivo es compatible desde 2004 y el proyecto se compromete a mantenerlo hasta 2050.",
          "**Dominio público:** puedes usarla en cualquier proyecto sin pagar ni pedir permiso.",
        ],
      },
      {
        type: "compare",
        caption: "SQLite frente a una base cliente-servidor",
        columns: ["SQLite", "PostgreSQL o MySQL"],
        rows: [
          { label: "Dónde corre", values: ["Dentro de tu app", "En un servidor aparte"] },
          { label: "Instalación", values: ["Ninguna: es una biblioteca", "Instalar, configurar y mantener el servidor"] },
          { label: "Usuarios y permisos", values: ["No tiene: quien abre el archivo ve todo", "Sí, dentro de la base"] },
          { label: "Varios servidores escribiendo", values: ["No es su fuerte", "Pensado para eso"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: pensar que «liviana» significa «de juguete». SQLite es SQL de verdad, con transacciones, índices, JSON y búsqueda de texto. Lo que no tiene es servidor, y eso trae ventajas y límites concretos.",
      },
      {
        type: "check",
        question: "Un equipo quiere que tres servidores web en máquinas distintas escriban a la vez en la misma base. ¿Qué diferencia de SQLite importa más aquí?",
        options: [
          "Que SQLite no entiende SQL estándar, así que cada servidor tendría que traducir sus consultas por separado.",
          "Que SQLite es un archivo local dentro de cada app, no un servidor al que varias máquinas se conectan por red.",
          "Que SQLite no puede guardar más de mil filas por tabla, y tres servidores escribiendo llenarían ese límite rápido.",
        ],
        answer: 1,
        explanation: "SQLite entiende SQL y guarda muchísimos datos. Su límite aquí es otro: no tiene un servidor que reciba conexiones de varias máquinas. En la lección sobre cuándo usarla lo verás en detalle.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué es SQLite. Lo mejor para entenderla es tocarla: en la próxima lección vas a crear tu primera base desde la terminal, con la herramienta oficial `sqlite3`.",
      },
    ],
    keyTakeaways: [
      "SQLite es una biblioteca que vive dentro de tu programa: no hay servidor ni red.",
      "Toda la base (tablas, índices, vistas) está en un único archivo portable.",
      "Tiene transacciones seguras: un corte de luz no deja cambios a medias.",
      "No tiene usuarios ni permisos, y no está pensada para que varias máquinas escriban en la misma base.",
    ],
  },
  {
    slug: "sqlite-tu-primera-base-con-la-cli",
    title: "Tu primera base con la CLI sqlite3",
    summary: "Crea una base, una tabla y tus primeras consultas con la herramienta oficial sqlite3, y aprende sus comandos con punto más útiles.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear una base, una tabla y consultar datos con la CLI, y usar sus comandos con punto más útiles.",
    blocks: [
      {
        type: "p",
        text: "Un compañero te pasa el archivo `tienda.db` y te pregunta cuántos productos cuestan más de 5 dólares. No hay ninguna app instalada para abrirlo. ¿Qué haces? Con SQLite, alcanza con una terminal y un programa pequeño que ya viene en macOS y en la mayoría de los Linux.",
      },
      {
        type: "term",
        term: "CLI",
        definition: "un programa que se usa escribiendo comandos en la terminal en lugar de hacer clic. La CLI de SQLite se llama `sqlite3`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La CLI es como el mostrador de una ferretería: no hay vidriera bonita, pero pides exactamente lo que necesitas y te lo dan al instante. Las herramientas gráficas son la vidriera: cómodas para mirar, pero en un servidor remoto casi siempre solo tendrás el mostrador.",
      },
      { type: "h2", text: "Crear una base y una tabla" },
      {
        type: "p",
        text: "Escribe `sqlite3 tienda.db` en la terminal. Si el archivo no existe, SQLite lo crea en cuanto guardas algo. Verás el aviso `sqlite>`: ahí escribes SQL, terminando cada sentencia con punto y coma.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE productos (
  id     INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  precio REAL
);
INSERT INTO productos (nombre, precio)
VALUES ('Taza', 7.5), ('Libreta', 3.2), ('Lápiz', 1.1);

SELECT nombre, precio FROM productos WHERE precio > 5;
-- Taza|7.5`,
        caption: "SQL normal: crear una tabla, insertar tres filas y filtrar.",
      },
      {
        type: "p",
        text: "`CREATE TABLE` define la tabla y sus columnas. `INTEGER PRIMARY KEY` hace que `id` se complete solo con un número único; lo vas a entender a fondo en la lección sobre el rowid. `INSERT` agrega filas y `SELECT` las consulta.",
      },
      {
        type: "check",
        question: "Ejecutas `sqlite3 ventas.db` en una carpeta vacía y sales enseguida sin escribir nada. ¿Qué pasa con el archivo?",
        options: [
          "Se crea un archivo vacío de varios megabytes, reservado para las tablas que vayas a crear.",
          "El archivo se crea cuando guardas algo en él; si no escribes nada, puede no aparecer.",
          "Da error porque el archivo tenía que existir antes; `sqlite3` solo abre bases que ya están creadas.",
        ],
        answer: 1,
        explanation: "SQLite crea el archivo de forma perezosa: cuando hace falta escribir. No necesitas crearlo antes, y no da error si no existe.",
      },
      { type: "h2", text: "Los comandos con punto" },
      {
        type: "p",
        text: "Las líneas que empiezan con un punto no son SQL: son órdenes de la propia herramienta. No llevan punto y coma al final.",
      },
      {
        type: "code",
        lang: "text",
        code: `.tables              -- lista las tablas
.schema productos    -- muestra el CREATE TABLE
.mode table          -- resultados como tabla con bordes
.headers on          -- muestra el nombre de las columnas
.import --csv precios.csv precios   -- carga un CSV en una tabla
.dump                -- exporta toda la base como SQL
.quit                -- salir`,
        caption: "Los comandos que más vas a usar en el día a día.",
      },
      {
        type: "list",
        items: [
          "`.schema` es tu mejor amigo con una base ajena: te dice qué tablas y columnas hay.",
          "`.dump` genera un texto con todo el SQL para recrear la base: útil para revisarla o moverla.",
          "`.help` lista todos los comandos si olvidas alguno.",
        ],
      },
      {
        type: "term",
        term: "Base en memoria",
        definition: "una base que vive solo en la RAM y desaparece al cerrar la conexión. Se abre con `sqlite3` sin nombre de archivo o con el nombre especial `:memory:`.",
      },
      {
        type: "try",
        prompt: "Abre `sqlite3` sin argumentos, crea una tabla `amigos (nombre TEXT)`, inserta dos nombres, consulta y sal con `.quit`. Vuelve a abrir `sqlite3` sin argumentos y busca la tabla con `.tables`. ¿Está?",
        answer: "No está. Sin nombre de archivo trabajas en memoria y todo se borra al salir. Es ideal para probar algo rápido; para guardar, abre siempre un archivo, como `sqlite3 amigos.db`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si olvidas el punto y coma, la CLI muestra `...>` y espera más texto: no se colgó. Escribe `;` y Enter. Al revés, un comando con punto no lleva `;`.",
      },
      {
        type: "check",
        question: "Te dan `clinica.db` y necesitas saber qué columnas tiene la tabla `turnos` antes de consultarla. ¿Qué escribes en la CLI?",
        options: ["`SELECT columns FROM turnos;`", "`.schema turnos`", "`.dump turnos;` seguido de `.quit;`"],
        answer: 1,
        explanation: "`.schema turnos` muestra el `CREATE TABLE` con todas sus columnas y restricciones. No existe `SELECT columns`, y los comandos con punto no llevan punto y coma.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes crear y explorar bases. Antes de usar SQLite en un proyecto real, falta una decisión importante: ¿es la herramienta correcta para ese proyecto? Eso ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "`sqlite3 archivo.db` abre (o crea) una base y te deja escribir SQL terminado en punto y coma.",
      "Los comandos con punto (`.tables`, `.schema`, `.dump`, `.import`) son de la herramienta, no SQL.",
      "Sin nombre de archivo trabajas en memoria: todo se borra al salir.",
      "Aprende la CLI aunque uses herramientas gráficas: es lo que tendrás en un servidor.",
    ],
  },
  {
    slug: "sqlite-cuando-usarla-y-cuando-no",
    title: "Cuándo usar SQLite (y cuándo no)",
    summary: "SQLite brilla en un solo servidor o dispositivo y sufre con muchas máquinas escribiendo o carpetas de red. Aprende a decidir.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "decidir si SQLite encaja en un proyecto concreto y reconocer los escenarios que la ponen en riesgo.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo arranca un sistema de turnos para una cadena de consultorios. Alguien propone SQLite porque «es simple». Otro dice que «no sirve para producción». Los dos se equivocan a medias. Para decidir bien necesitas saber en qué es buena y dónde se rompe.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La documentación de SQLite lo resume con una frase: SQLite no compite con PostgreSQL, compite con abrir un archivo. Piensa en una libreta frente a una oficina de registros: la libreta es tuya y la usas al instante; la oficina atiende a muchas personas a la vez, pero hay que ir hasta allá y tiene empleados que mantener.",
      },
      { type: "h2", text: "Donde SQLite brilla" },
      {
        type: "list",
        items: [
          "**Apps móviles y de escritorio:** la base local de casi todas las apps de Android e iOS.",
          "**Herramientas y formatos de archivo:** un solo archivo con estructura, mejor que inventar tu propio formato.",
          "**Webs en un solo servidor:** muchas apps pequeñas y medianas la usan como base principal.",
          "**Análisis de datos, cachés y tests:** cargar un CSV y consultarlo con SQL en segundos.",
        ],
      },
      {
        type: "p",
        text: "En todos esos casos se cumple lo mismo: un solo programa (o unos pocos en la misma máquina) usa la base, y la mayoría de las operaciones son lecturas. Con transacciones bien armadas, SQLite procesa miles de escrituras por segundo en un disco local.",
      },
      {
        type: "check",
        question: "Una app de recetas para Android guarda las favoritas del usuario y debe funcionar sin internet. ¿Encaja SQLite?",
        options: [
          "No: SQLite necesita internet para funcionar, porque guarda los datos en un servidor remoto.",
          "Sí: es una base local dentro de la app, sin servidor, ideal para funcionar sin conexión.",
          "Solo si instalas un servidor SQLite en el teléfono, que corra aparte de la app de recetas.",
        ],
        answer: 1,
        explanation: "Es el caso de uso clásico. SQLite viene incluida en Android y iOS, no necesita red y guarda los datos en un archivo del propio dispositivo.",
      },
      { type: "h2", text: "Donde SQLite sufre" },
      {
        type: "term",
        term: "Sistema de archivos de red",
        definition: "una carpeta que parece local pero está en otra máquina, como una unidad compartida de la oficina (NFS o SMB). Leer y escribir ahí pasa por la red.",
      },
      {
        type: "compare",
        caption: "Señales para elegir",
        columns: ["SQLite encaja", "Mejor un servidor (PostgreSQL, MySQL)"],
        rows: [
          { label: "Quién escribe", values: ["Una app en una máquina", "Varios servidores a la vez"] },
          { label: "Dónde está el archivo", values: ["Disco local", "Tendría que estar en una carpeta de red"] },
          { label: "Permisos", values: ["La app controla el acceso", "Necesitas usuarios y permisos dentro de la base"] },
          { label: "Escrituras", values: ["Moderadas, transacciones cortas", "Muchísimas escrituras simultáneas sin pausa"] },
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca pongas una base SQLite en uso dentro de una carpeta de red ni en una carpeta sincronizada (Dropbox, iCloud, OneDrive). SQLite depende de bloqueos de archivo que esos sistemas no garantizan, y la base se puede corromper.",
      },
      {
        type: "p",
        text: "Existen servicios que ponen una capa encima de SQLite para usarla desde varios lugares, como Cloudflare D1 o Turso. Los verás más adelante. Pero incluso ellos mantienen la regla de fondo: las escrituras van a un único lugar principal.",
      },
      {
        type: "try",
        prompt: "Vuelve al sistema de turnos del inicio. Imagina dos versiones: (a) un único servidor web con la base en su disco; (b) cinco servidores web detrás de un balanceador, todos escribiendo turnos. ¿En cuál elegirías SQLite?",
        answer: "En (a), SQLite es una opción razonable: una sola máquina, disco local y transacciones cortas. En (b) conviene PostgreSQL o MySQL, porque cinco máquinas tendrían que escribir en el mismo archivo y SQLite no tiene un servidor que las coordine.",
      },
      {
        type: "check",
        question: "Para «compartir» la base, alguien pone `app.db` en una carpeta de red de la oficina y conecta tres computadoras. ¿Cuál es el riesgo principal?",
        options: [
          "Que la base sea un poco más lenta por la red, sin otro problema mientras la conexión no se corte.",
          "Que los bloqueos de archivo en la red no sean fiables y la base se corrompa.",
          "Ninguno: SQLite detecta que el archivo está en la red y se adapta sola al acceso compartido.",
        ],
        answer: 1,
        explanation: "La lentitud es lo de menos. El peligro real es la corrupción: SQLite confía en que el sistema de archivos respete los bloqueos, y en carpetas de red eso no siempre pasa.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes cuándo elegir SQLite. Ahora toca diseñar tablas, y ahí SQLite tiene una sorpresa para quien viene de otras bases: el tipo de dato no pertenece a la columna, sino a cada valor.",
      },
    ],
    keyTakeaways: [
      "SQLite encaja cuando una app en una máquina usa la base: móviles, escritorio, herramientas, webs en un servidor.",
      "No encaja cuando varias máquinas escriben en la misma base o necesitas usuarios y permisos dentro de ella.",
      "Nunca uses una base SQLite activa en una carpeta de red o sincronizada: se puede corromper.",
      "Los servicios basados en SQLite (D1, Turso) igual mandan las escrituras a un único lugar.",
    ],
  },
  {
    slug: "sqlite-tipos-y-afinidad",
    title: "Tipos dinámicos y afinidad",
    summary: "En SQLite el tipo pertenece a cada valor, no a la columna. Aprende las cinco clases de almacenamiento y las trampas de la afinidad.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "predecir qué tipo guarda SQLite para un valor y evitar las trampas de `STRING` y `VARCHAR(n)`.",
    blocks: [
      {
        type: "p",
        text: "Importas una lista de clientes y el código postal `'01234'` aparece guardado como `1234`. En otra tabla, alguien guardó la palabra `'pendiente'` en una columna `INTEGER` y nadie recibió un error. No es un bug de SQLite: es su forma de manejar los tipos, y conviene conocerla antes de diseñar una sola tabla.",
      },
      {
        type: "term",
        term: "Clase de almacenamiento",
        definition: "el tipo real de un valor guardado en SQLite. Hay cinco: `NULL`, `INTEGER` (entero), `REAL` (número con decimales), `TEXT` (texto) y `BLOB` (bytes tal cual, como una imagen).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "En PostgreSQL cada columna es un molde rígido: si el valor no entra, se rechaza. En una tabla normal de SQLite cada columna es más bien una etiqueta en un cajón que dice «aquí suelen ir números». SQLite intenta acomodar lo que guardas como número, pero si no puede, lo guarda igual.",
      },
      { type: "h2", text: "El tipo es del valor, no de la columna" },
      {
        type: "p",
        text: "La función `typeof()` te dice la clase de almacenamiento de cada valor. Dos filas de la misma columna pueden tener clases distintas. Tampoco hay tipos propios para booleanos ni fechas: los booleanos son enteros `0` y `1`, y las fechas se guardan como texto o como número.",
      },
      {
        type: "term",
        term: "Afinidad",
        definition: "la preferencia de tipo de una columna en SQLite. Al guardar, SQLite intenta convertir el valor a esa preferencia si no pierde información; si no puede, guarda el valor como vino.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE prueba (a INTEGER, b TEXT, c STRING, d);
INSERT INTO prueba VALUES ('42', 42, '007', '42');
INSERT INTO prueba VALUES ('hola', 3.5, 'x', 1);

SELECT typeof(a), typeof(b), typeof(c), c, typeof(d) FROM prueba;
-- integer | text | integer | 7 | text
-- text    | text | text    | x | integer`,
        caption: "El texto '42' se convirtió en entero; 'hola' no se podía convertir y entró como texto.",
      },
      {
        type: "p",
        text: "Mira la columna `a`: el texto `'42'` se guardó como entero porque se puede convertir sin perder nada. `'hola'` no se puede convertir, así que entró como texto, sin error. La columna `b` tiene afinidad de texto y convirtió el número `42` en `'42'`. La columna `d` no declara tipo y guarda todo como viene.",
      },
      {
        type: "check",
        question: "En una tabla normal, la columna `edad INTEGER` recibe el valor `'treinta'`. ¿Qué pasa?",
        options: [
          "SQLite lanza un error de tipo y rechaza el `INSERT`, porque la columna fue declarada como `INTEGER`.",
          "Se guarda el texto `'treinta'`, porque no se puede convertir a número sin perder información.",
          "Se guarda `0`, porque es lo que da convertir un texto que no es número.",
        ],
        answer: 1,
        explanation: "En tablas normales la afinidad es una preferencia, no una regla. Si la conversión no es posible, SQLite guarda el valor original. En la próxima lección verás cómo convertir eso en un error con `STRICT`.",
      },
      { type: "h2", text: "Cómo se deduce la afinidad" },
      {
        type: "p",
        text: "SQLite mira el nombre del tipo que escribiste y aplica estas reglas en orden. Por eso acepta casi cualquier nombre de tipo, incluso inventado.",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Contiene `INT` → entero (`INT`, `BIGINT`, `TINYINT`).",
          "Contiene `CHAR`, `CLOB` o `TEXT` → texto (`VARCHAR(20)` también).",
          "Contiene `BLOB` o no hay tipo → ninguna conversión.",
          "Contiene `REAL`, `FLOA` o `DOUB` → número con decimales.",
          "Cualquier otro nombre → numérica (`DECIMAL`, `BOOLEAN`, `DATE` y también `STRING`).",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "Dos trampas clásicas. `STRING` no contiene `CHAR` ni `TEXT`, así que su afinidad es numérica: `'007'` se convierte en `7`. Usa siempre `TEXT`. Y `VARCHAR(10)` no limita nada: SQLite ignora el número. Si necesitas un máximo, agrega `CHECK (length(col) <= 10)`.",
      },
      {
        type: "try",
        prompt: "Sin ejecutar nada, predice la afinidad de estas columnas: `telefono STRING`, `precio DECIMAL(10,2)`, `nombre VARCHAR(5)`, `foto BLOB`. ¿Cuál de ellas puede perder los ceros a la izquierda de un dato?",
        answer: "`telefono STRING` → numérica; `precio DECIMAL(10,2)` → numérica; `nombre VARCHAR(5)` → texto (y no limita a 5); `foto BLOB` → sin conversión. `telefono` es la peligrosa: `'0114567'` se guardaría como el número `114567`. Debería ser `TEXT`.",
      },
      {
        type: "check",
        question: "Guardas fechas en la columna `creado_en TEXT` con el formato `'2026-03-15T10:30:00Z'`. ¿Por qué ese formato es buena idea en SQLite?",
        options: [
          "Porque SQLite tiene un tipo `DATE` nativo que exige ese formato y rechaza cualquier otro al insertar.",
          "Porque el texto ISO-8601 se ordena bien alfabéticamente y `date()`, `datetime()` y `strftime()` lo entienden.",
          "Porque así SQLite lo convierte automáticamente en un número de segundos y las comparaciones son más rápidas.",
        ],
        answer: 1,
        explanation: "SQLite no tiene tipo de fecha. Guardar texto ISO-8601 (año, mes, día, hora) hace que ordenar como texto sea ordenar por fecha, y las funciones de fecha de SQLite lo leen directamente. La otra opción común es un entero con segundos Unix.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "La flexibilidad de tipos tiene usos, pero en una app nueva casi siempre preferirás que SQLite rechace los datos equivocados. Para eso existen las tablas `STRICT`, que ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Cada valor tiene una de cinco clases: NULL, INTEGER, REAL, TEXT o BLOB; `typeof()` te la muestra.",
      "El tipo declarado es una afinidad: una preferencia que se deduce del nombre, no una regla.",
      "`STRING` tiene afinidad numérica y `VARCHAR(n)` no limita la longitud: usa `TEXT` y `CHECK`.",
      "No hay booleanos ni fechas nativos: usa enteros 0/1 y texto ISO-8601 o segundos Unix.",
    ],
  },
  {
    slug: "sqlite-tablas-strict-y-restricciones",
    title: "Tablas STRICT y restricciones",
    summary: "Haz que SQLite rechace datos inválidos con tablas STRICT, NOT NULL, CHECK y DEFAULT, y guarda bien booleanos, fechas y dinero.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 8,
    module: "Diseñar tablas",
    objective: "crear una tabla `STRICT` con `NOT NULL`, `CHECK` y `DEFAULT` que rechace datos inválidos, incluidos booleanos, fechas y dinero.",
    blocks: [
      {
        type: "p",
        text: "Tu app de pagos lleva meses en uso. Un día el reporte mensual da cualquier cosa: hay importes guardados como `'mil'`, pagos con moneda vacía y un campo `pagado` con el valor `7`. Ningún `INSERT` falló. Todo eso pudo evitarse en el diseño de la tabla.",
      },
      {
        type: "term",
        term: "Tabla STRICT",
        definition: "una tabla donde SQLite exige que cada valor sea del tipo declarado en su columna. Si no se puede convertir sin perder información, la inserción falla con un error.",
      },
      {
        type: "term",
        term: "Restricción",
        definition: "una regla que la base verifica en cada escritura, como «este campo no puede estar vacío» (`NOT NULL`) o «este número debe ser positivo» (`CHECK`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una tabla con restricciones es como un formulario con validación: no te deja enviarlo si el email está vacío o la edad es negativa. La diferencia es que la base valida siempre, venga el dato de tu app, de un script o de alguien en la CLI.",
      },
      { type: "h2", text: "Una tabla que se defiende sola" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE pagos (
  id          INTEGER PRIMARY KEY,
  importe_cts INTEGER NOT NULL CHECK (importe_cts > 0),
  moneda      TEXT    NOT NULL CHECK (length(moneda) = 3),
  pagado      INTEGER NOT NULL DEFAULT 0 CHECK (pagado IN (0, 1)),
  creado_en   TEXT    NOT NULL DEFAULT (datetime('now')),
  usuario_id  INTEGER NOT NULL REFERENCES usuarios(id)
) STRICT;

INSERT INTO pagos (importe_cts, moneda, usuario_id) VALUES ('1500', 'ARS', 1); -- ok: 1500
INSERT INTO pagos (importe_cts, moneda, usuario_id) VALUES ('mil', 'ARS', 1);
-- Error: cannot store TEXT value in INTEGER column pagos.importe_cts`,
        caption: "STRICT va después del paréntesis de cierre. Cada columna se protege con su propia regla.",
      },
      {
        type: "p",
        text: "Recorre la tabla de arriba abajo. `NOT NULL` obliga a dar un valor. `CHECK` agrega una condición que debe ser verdadera. `DEFAULT` pone un valor si no lo das; si es una expresión, como `datetime('now')`, va entre paréntesis. `REFERENCES` declara que `usuario_id` apunta a la tabla `usuarios` (una clave foránea).",
      },
      {
        type: "p",
        text: "`STRICT` sigue convirtiendo cuando no se pierde nada: el texto `'1500'` entra como el entero `1500`. Pero `'mil'` ya no se cuela: la inserción falla. En una tabla `STRICT` cada columna debe usar uno de estos tipos: `INT`, `INTEGER`, `REAL`, `TEXT`, `BLOB` o `ANY` (acepta cualquier cosa sin convertirla).",
      },
      {
        type: "check",
        question: "En la tabla `pagos` de arriba, ejecutas `INSERT INTO pagos (importe_cts, moneda, usuario_id) VALUES (500, 'pesos', 1)`. ¿Qué pasa?",
        options: [
          "Se guarda, porque `moneda` es `TEXT` y `'pesos'` es texto, así que cumple con el tipo de la columna.",
          "Falla por el `CHECK (length(moneda) = 3)`: `'pesos'` tiene 5 letras.",
          "Se guarda `'pes'`, recortado a 3 letras para que cumpla el `CHECK`.",
        ],
        answer: 1,
        explanation: "El tipo es correcto, pero la restricción `CHECK` no se cumple. SQLite nunca recorta valores: si una regla falla, rechaza la fila completa.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Ojo con `REFERENCES`: SQLite lo acepta siempre, pero solo lo hace cumplir si la conexión activó las claves foráneas. Lo verás en la lección de pragmas; es una de las sorpresas más comunes.",
      },
      { type: "h2", text: "Booleanos, fechas y dinero" },
      {
        type: "compare",
        caption: "Cómo guardar en SQLite los datos que no tienen tipo propio",
        columns: ["Cómo guardarlo", "Por qué"],
        rows: [
          { label: "Booleano", values: ["`INTEGER` con `CHECK (x IN (0, 1))`", "No hay tipo booleano; el CHECK impide valores como 7"] },
          { label: "Fecha y hora", values: ["`TEXT` ISO-8601 en UTC o `INTEGER` con segundos Unix", "Se ordenan bien y las funciones de fecha los entienden"] },
          { label: "Dinero", values: ["`INTEGER` en centavos", "`REAL` acumula errores de redondeo: 0.1 + 0.2 no da 0.3 exacto"] },
          { label: "Lista de opciones", values: ["`TEXT` con `CHECK (estado IN ('a', 'b'))`", "No hay tipo enum; el CHECK hace de enum"] },
        ],
      },
      {
        type: "try",
        prompt: "Diseña la columna `estado` de una tabla de pedidos que solo puede valer `'pendiente'`, `'enviado'` o `'entregado'`, que sea obligatoria y empiece en `'pendiente'`.",
        answer: "`estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'enviado', 'entregado'))`. Con `NOT NULL` no puede faltar, `DEFAULT` da el valor inicial y el `CHECK` rechaza cualquier otro texto, incluso `'Enviado'` con mayúscula.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Las tablas `STRICT` existen desde SQLite 3.37 (2021). Si distribuyes el archivo a sistemas con una versión más vieja, como algunos teléfonos antiguos, no podrán abrir esas tablas. Revisa la versión con `SELECT sqlite_version()`.",
      },
      {
        type: "check",
        question: "Tu tienda guarda precios en `precio REAL`. Al sumar miles de ventas, el total difiere en algunos centavos del sistema contable. ¿Qué cambio de diseño lo evita?",
        options: [
          "Usar `precio TEXT` y convertirlo al sumar, para que el valor no pierda decimales al guardarse.",
          "Guardar `precio_cts INTEGER` con el importe en centavos y dividir por 100 solo al mostrarlo.",
          "Redondear cada `SUM` con `ROUND(..., 2)`, que corrige el error acumulado de cada suma.",
        ],
        answer: 1,
        explanation: "Los enteros son exactos; `REAL` es coma flotante y acumula pequeños errores. Redondear al final esconde el síntoma, pero los errores ya se sumaron. Con centavos enteros, cada suma es exacta.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tus tablas ya rechazan datos inválidos. Falta entender la columna `id INTEGER PRIMARY KEY` que pusiste en todas: detrás hay una columna oculta, el rowid, que explica por qué esa forma exacta es tan especial.",
      },
    ],
    keyTakeaways: [
      "`STRICT` al final del `CREATE TABLE` hace que SQLite rechace valores del tipo equivocado.",
      "`NOT NULL`, `CHECK` y `DEFAULT` convierten las reglas del negocio en reglas de la base.",
      "Booleanos como 0/1 con CHECK, fechas en ISO-8601 o segundos Unix y dinero en centavos enteros.",
      "`REFERENCES` declara una clave foránea, pero solo se aplica si la conexión la activa.",
    ],
    practice: ["sqlite-tabla-strict-de-tareas"],
  },
  {
    slug: "sqlite-rowid-y-claves-primarias",
    title: "rowid e INTEGER PRIMARY KEY",
    summary: "Cada fila de SQLite tiene un número oculto, el rowid. Aprende por qué INTEGER PRIMARY KEY lo aprovecha, RETURNING y AUTOINCREMENT.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 7,
    module: "Diseñar tablas",
    objective: "declarar una clave primaria que use el rowid, obtener el id insertado con `RETURNING` y decidir si necesitas `AUTOINCREMENT`.",
    blocks: [
      {
        type: "p",
        text: "Importaste una lista de contactos a una tabla sin clave primaria y quedó llena de duplicados. Quieres borrar las copias y conservar la primera de cada una, pero ninguna columna identifica cada fila. ¿Cómo dices «borra esta fila y no aquella»? En SQLite, cada fila ya tiene un número propio, aunque no lo hayas pedido.",
      },
      {
        type: "term",
        term: "rowid",
        definition: "un número entero único que SQLite asigna a cada fila de una tabla normal. Es una columna oculta: no aparece en `SELECT *`, pero puedes pedirla por su nombre.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El rowid es como el número de turno que te da la máquina de una carnicería: lo recibes aunque no lo pidas, identifica a cada cliente y la fila se atiende en ese orden. La tabla se guarda ordenada por ese número, así que encontrar una fila por su rowid es lo más rápido que existe en SQLite.",
      },
      { type: "h2", text: "La columna oculta" },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE notas (texto TEXT NOT NULL);
INSERT INTO notas VALUES ('hola'), ('adiós'), ('hola');

SELECT rowid, texto FROM notas;
-- 1 | hola
-- 2 | adiós
-- 3 | hola

DELETE FROM notas WHERE rowid = 3;   -- borra solo la copia`,
        caption: "La tabla no declara ningún id, pero cada fila tiene su rowid.",
      },
      {
        type: "p",
        text: "Con el rowid puedes señalar una fila exacta aunque otras tengan los mismos datos. Para borrar duplicados, por ejemplo, conservas la de rowid más bajo de cada grupo con `MIN(rowid)` y `GROUP BY`.",
      },
      {
        type: "check",
        question: "La tabla `contactos(email, nombre)` tiene tres filas con `ana@x.com`, con rowid 2, 5 y 9. Quieres quedarte con la primera insertada. ¿Cuál conservas?",
        options: ["La de rowid 9, la más reciente.", "La de rowid 2, el más bajo del grupo.", "Cualquiera: SQLite elige al azar cuál es la primera."],
        answer: 1,
        explanation: "Si no hubo borrados raros, el rowid más bajo es la fila más vieja. El patrón típico es `DELETE ... WHERE rowid NOT IN (SELECT MIN(rowid) ... GROUP BY email)`.",
      },
      { type: "h2", text: "INTEGER PRIMARY KEY: ponerle nombre al rowid" },
      {
        type: "p",
        text: "Si declaras una columna exactamente como `INTEGER PRIMARY KEY`, esa columna **es** el rowid con otro nombre. No ocupa espacio extra ni necesita un índice aparte. Si insertas sin darle valor, SQLite le asigna uno: normalmente el mayor existente más uno.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE TABLE usuarios (
  id    INTEGER PRIMARY KEY,      -- alias del rowid
  email TEXT NOT NULL UNIQUE
) STRICT;

INSERT INTO usuarios (email) VALUES ('ana@ejemplo.com') RETURNING id;
-- 1

CREATE TABLE t1 (id INT PRIMARY KEY);   -- ojo: INT no es INTEGER`,
        caption: "RETURNING devuelve el id recién creado en la misma sentencia.",
      },
      {
        type: "p",
        text: "`RETURNING id` te devuelve el id que se acaba de asignar, sin una segunda consulta. Fíjate en la última línea: `INT PRIMARY KEY` no es lo mismo. Solo la forma exacta `INTEGER PRIMARY KEY` crea el alias; cualquier otra crea una columna normal más un índice aparte, que ocupa espacio y es más lento.",
      },
      {
        type: "term",
        term: "AUTOINCREMENT",
        definition: "una palabra que se agrega a `INTEGER PRIMARY KEY` para que SQLite nunca reutilice un id, ni siquiera el de una fila borrada.",
      },
      {
        type: "try",
        prompt: "Sin `AUTOINCREMENT`, insertas filas con id 1, 2 y 3, borras la 3 e insertas una nueva. ¿Qué id puede recibir? ¿En qué caso eso sería un problema?",
        answer: "Puede recibir el 3 otra vez, porque el siguiente id suele ser el mayor existente más uno. Es un problema si el id viejo quedó guardado en otro lugar, por ejemplo en un enlace `/pedidos/3` enviado por email o en otro sistema: ahora apuntaría a un pedido distinto.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La propia documentación de SQLite recomienda no usar `AUTOINCREMENT` salvo que lo necesites: agrega trabajo extra en cada inserción. Úsalo solo si un id reutilizado podría confundir a alguien o a otro sistema.",
      },
      {
        type: "check",
        question: "Ves esta tabla en un proyecto: `CREATE TABLE productos (id INT PRIMARY KEY, nombre TEXT)`. ¿Qué le dirías al equipo?",
        options: [
          "Está perfecta: `INT` e `INTEGER` son lo mismo en SQLite, así que el id ya es el rowid de cada fila.",
          "Conviene `INTEGER PRIMARY KEY`: con `INT` el id no es alias del rowid y se crea un índice extra.",
          "Hay que agregar `AUTOINCREMENT` para que funcione, porque sin él la clave primaria no genera ids.",
        ],
        answer: 1,
        explanation: "Ambos tienen afinidad entera, pero solo `INTEGER PRIMARY KEY`, escrito así, convierte la columna en el rowid. Es un detalle de una palabra con impacto en espacio y velocidad.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "No todas las tablas tienen un número como identidad natural: un código de país, una clave compuesta o un UUID. Para esos casos SQLite ofrece tablas sin rowid, que ves en la próxima lección.",
      },
    ],
    keyTakeaways: [
      "Toda tabla normal tiene un rowid oculto, único por fila, y se guarda ordenada por él.",
      "Solo `INTEGER PRIMARY KEY` exacto convierte la columna en alias del rowid; `INT PRIMARY KEY` no.",
      "`RETURNING id` devuelve el id asignado en la misma sentencia `INSERT`.",
      "`AUTOINCREMENT` evita reutilizar ids a cambio de trabajo extra: úsalo solo si lo necesitas.",
    ],
    practice: ["sqlite-deduplicar-con-rowid"],
  },
  {
    slug: "sqlite-without-rowid-y-claves-naturales",
    title: "Tablas WITHOUT ROWID y claves naturales",
    summary: "Cuando la clave no es un entero, una tabla WITHOUT ROWID guarda las filas ordenadas por ella. Aprende cuándo conviene y cuándo no.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 7,
    module: "Diseñar tablas",
    objective: "decidir cuándo una tabla `WITHOUT ROWID` ahorra trabajo y cómo combinar un id interno con un identificador público.",
    blocks: [
      {
        type: "p",
        text: "Tienes una tabla que dice qué etiquetas lleva cada artículo de un blog: `(articulo_id, etiqueta)`. La identidad de cada fila es el par completo, no un número. Con una tabla normal, SQLite guarda las filas ordenadas por rowid y, aparte, un índice para la clave primaria. Son dos estructuras para algo que podría ser una.",
      },
      {
        type: "term",
        term: "Clave natural",
        definition: "una clave primaria que sale de los propios datos, como el código de país `'AR'` o el par `(articulo_id, etiqueta)`, en lugar de un número inventado.",
      },
      {
        type: "term",
        term: "Tabla WITHOUT ROWID",
        definition: "una tabla sin el rowid oculto, guardada directamente ordenada por su clave primaria.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una tabla normal con clave de texto es como un archivo de fichas ordenadas por número de llegada, más un índice alfabético aparte que te dice «Pérez está en la ficha 812». Una tabla `WITHOUT ROWID` ordena las fichas directamente por apellido: encuentras a Pérez sin pasar por el índice.",
      },
      { type: "h2", text: "Cómo se declara" },
      {
        type: "code",
        lang: "sql",
        code: `-- Tabla de unión: clave compuesta y filas pequeñas
CREATE TABLE etiquetas_articulo (
  articulo_id INTEGER NOT NULL,
  etiqueta    TEXT    NOT NULL,
  PRIMARY KEY (articulo_id, etiqueta)
) STRICT, WITHOUT ROWID;

-- Diccionario de ajustes: clave de texto
CREATE TABLE ajustes (
  clave TEXT PRIMARY KEY,
  valor ANY
) STRICT, WITHOUT ROWID;`,
        caption: "Si la tabla es STRICT y WITHOUT ROWID, se separan con una coma.",
      },
      {
        type: "p",
        text: "Toda tabla `WITHOUT ROWID` necesita una `PRIMARY KEY` declarada: es lo que define el orden. A cambio, una búsqueda por esa clave hace un solo recorrido en lugar de dos, y la tabla ocupa menos espacio porque no hay índice duplicado.",
      },
      {
        type: "diagram",
        caption: "Con clave de texto, la tabla normal usa dos estructuras; WITHOUT ROWID usa una sola ordenada por la clave.",
        layout: "nested",
        root: {
          label: "Buscar la clave 'tema'",
          children: [
            { label: "Tabla normal", sub: "índice → rowid → tabla", children: [{ label: "Índice de la clave" }, { label: "Tabla por rowid" }] },
            { label: "WITHOUT ROWID", sub: "un solo recorrido", highlight: true, children: [{ label: "Tabla por clave" }] },
          ],
        },
      },
      {
        type: "check",
        question: "¿Qué tabla es mejor candidata para `WITHOUT ROWID`?",
        options: [
          "`usuarios (id INTEGER PRIMARY KEY, email, nombre)`.",
          "`seguidores (usuario_id, seguido_id)` con clave primaria compuesta por ambos.",
          "`archivos (id INTEGER PRIMARY KEY, contenido BLOB)` con fotos de varios megas.",
        ],
        answer: 1,
        explanation: "La tabla de seguidores tiene clave compuesta y filas pequeñas: el caso ideal. `usuarios` ya usa el rowid como clave, así que no gana nada. Y las filas grandes, como fotos, rinden peor sin rowid.",
      },
      { type: "h2", text: "Cuándo no conviene" },
      {
        type: "list",
        items: [
          "**Filas grandes:** con textos largos o blobs, el orden por clave obliga a mover más datos. La guía oficial la recomienda para filas pequeñas.",
          "**Clave entera simple:** `INTEGER PRIMARY KEY` ya es el rowid; no ganas nada.",
          "**Necesitas el rowid:** sin él no hay `last_insert_rowid()` ni `AUTOINCREMENT`.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "En tablas normales, una clave primaria que no es `INTEGER PRIMARY KEY` admite `NULL` por un error histórico que SQLite conserva por compatibilidad. Escribe `NOT NULL` explícito o usa `STRICT`: en tablas `STRICT` y `WITHOUT ROWID` la clave primaria nunca admite `NULL`.",
      },
      { type: "h2", text: "Un id para dentro y otro para fuera" },
      {
        type: "p",
        text: "Un dilema común: los ids `1, 2, 3` son rápidos para unir tablas, pero si aparecen en una URL como `/pedidos/41`, cualquiera adivina que existe el 42. La solución habitual es tener los dos: un `INTEGER PRIMARY KEY` interno y una columna de texto `UNIQUE` con un identificador aleatorio, como un UUID, para mostrar afuera.",
      },
      {
        type: "try",
        prompt: "Diseña la tabla `pedidos` de una tienda con un id interno rápido para los joins y un código público para la URL de seguimiento que no se pueda adivinar.",
        answer: "Por ejemplo: `CREATE TABLE pedidos (id INTEGER PRIMARY KEY, codigo TEXT NOT NULL UNIQUE, cliente_id INTEGER NOT NULL, ...) STRICT;`. Las otras tablas se unen por `id`; la URL usa `codigo`, que tu app genera al crear el pedido (por ejemplo, un UUID versión 7 o un token aleatorio largo).",
      },
      {
        type: "check",
        question: "Un equipo guarda referencias a `rowid` en otra tabla, pero su tabla no declara ningún `INTEGER PRIMARY KEY`. Después de un `VACUUM`, las referencias apuntan a filas equivocadas. ¿Qué pasó?",
        options: [
          "`VACUUM` borra filas al azar para liberar espacio, y las que quedan se corren de lugar.",
          "Sin una columna `INTEGER PRIMARY KEY` declarada, `VACUUM` puede renumerar los rowid.",
          "Los rowid cambian cada vez que se abre la base, así que nunca sirven como referencia.",
        ],
        answer: 1,
        explanation: "Si el rowid tiene nombre propio (`id INTEGER PRIMARY KEY`), es estable. Si es solo la columna oculta, `VACUUM` puede reasignarlo. Si vas a guardar referencias a filas, declara siempre la columna.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes diseñar tablas sólidas. Ahora toca usarlas desde un programa: en el próximo módulo conectas SQLite desde Python y Node.js, con consultas seguras y sentencias preparadas.",
      },
    ],
    keyTakeaways: [
      "`WITHOUT ROWID` guarda la tabla ordenada por su clave primaria: una búsqueda en lugar de dos.",
      "Conviene con claves no enteras o compuestas y filas pequeñas; no con filas grandes.",
      "Declara `NOT NULL` en claves primarias que no son `INTEGER PRIMARY KEY`, o usa `STRICT`.",
      "Combina un id entero interno con un código público aleatorio para URLs y APIs.",
    ],
  },
];

export default lessons;
