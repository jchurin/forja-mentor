import type { Lesson } from "../../types";

/**
 * PostgreSQL: final de "Consultar y modificar datos", "Rápido aunque crezca" y el comienzo de
 * "Muchos usuarios a la vez" (lecciones 9–16). Plan: docs/curriculum/postgresql.md
 */
const lessons: Lesson[] = [
  {
    slug: "postgresql-insert-returning-y-upsert",
    title: "Escribir datos: RETURNING y upsert",
    summary: "Inserta y actualiza filas recibiendo de vuelta lo que cambió con RETURNING, y resuelve «insertar o actualizar» con ON CONFLICT.",
    skillId: "postgresql",
    level: "principiante",
    minutes: 8,
    module: "Consultar y modificar datos",
    objective: "insertar, actualizar y hacer upserts con `ON CONFLICT`, recibiendo de vuelta los datos que cambiaron.",
    blocks: [
      {
        type: "p",
        text: "Tu app sincroniza el catálogo de un proveedor cada hora. Llegan 5.000 productos: algunos son nuevos y otros ya existen con otro precio. Si primero preguntas «¿existe?» y después decides si insertar o actualizar, haces 10.000 viajes a la base, y si dos sincronizaciones corren a la vez, terminas con duplicados.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como la lista de invitados de una fiesta. Llega alguien: si no está, lo anotas; si ya está, actualizas su número de acompañantes. Lo natural es hacerlo de una sola vez, no ir a preguntarle a otra persona si ya está anotado y volver.",
      },
      { type: "h2", text: "INSERT, UPDATE y DELETE con RETURNING" },
      {
        type: "term",
        term: "RETURNING",
        definition: "una cláusula propia de PostgreSQL que devuelve las filas que acabas de insertar, actualizar o borrar, como si fuera un `SELECT`. Así obtienes el `id` nuevo sin otra consulta.",
      },
      {
        type: "code",
        lang: "sql",
        code: `INSERT INTO clientes (email, pais)
VALUES ('lucia@ejemplo.com', 'CO')
RETURNING id, email;

UPDATE pedidos SET estado = 'pagado'
WHERE id = 42 AND estado = 'pendiente'
RETURNING id, estado;

DELETE FROM carritos
WHERE actualizado_en < now() - interval '30 days'
RETURNING id;`,
      },
      {
        type: "p",
        text: "Fíjate en el `UPDATE`: la condición `estado = 'pendiente'` hace que solo cambie un pedido que todavía está pendiente. Si `RETURNING` no devuelve filas, sabes que otro proceso ya lo pagó o lo canceló, y tu app puede reaccionar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un `UPDATE` o `DELETE` sin `WHERE` cambia **todas** las filas de la tabla. Antes de ejecutar uno a mano en producción, corre primero un `SELECT` con la misma condición para ver cuántas filas toca.",
      },
      {
        type: "check",
        question: "Tu API crea un pedido y necesita devolver su `id` al usuario. ¿Qué es lo más simple y seguro?",
        options: [
          "Insertar y después hacer `SELECT max(id) FROM pedidos`.",
          "Insertar con `RETURNING id`.",
          "Calcular el `id` en la app antes de insertar.",
        ],
        answer: 1,
        explanation: "`max(id)` falla si otro pedido se insertó en el medio: te devolvería el de otra persona. `RETURNING` te da exactamente la fila que tú insertaste, en el mismo viaje.",
      },
      { type: "h2", text: "Upsert: insertar o actualizar" },
      {
        type: "term",
        term: "Upsert",
        definition: "mezcla de «update» e «insert»: insertar una fila y, si ya existe una con la misma clave, actualizarla. En PostgreSQL se escribe con `INSERT ... ON CONFLICT`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `INSERT INTO productos (sku, nombre, precio)
VALUES ('REM-001', 'Remera básica', 16500)
ON CONFLICT (sku) DO UPDATE
  SET nombre = EXCLUDED.nombre,
      precio = EXCLUDED.precio
RETURNING id, precio;`,
      },
      {
        type: "list",
        items: [
          "`ON CONFLICT (sku)`: si choca con una fila que tiene el mismo `sku`… (la columna necesita un `UNIQUE` o ser clave primaria).",
          "`DO UPDATE SET`: …actualiza esa fila en lugar de dar error.",
          "`EXCLUDED`: la fila que intentabas insertar. `EXCLUDED.precio` es el precio nuevo.",
          "`DO NOTHING` en lugar de `DO UPDATE`: ignora el duplicado sin error.",
        ],
      },
      {
        type: "diagram",
        caption: "Qué decide PostgreSQL en un upsert, todo dentro de una sola sentencia y sin carreras.",
        layout: "flow",
        nodes: [
          { label: "INSERT", sub: "fila con sku REM-001" },
          { label: "¿Existe el sku?", sub: "lo revisa el índice UNIQUE", highlight: true },
          { label: "No: inserta", sub: "fila nueva" },
          { label: "Sí: actualiza", sub: "usa EXCLUDED" },
        ],
      },
      {
        type: "try",
        prompt: "Una app cuenta las visitas por página en `visitas(pagina text PRIMARY KEY, total int)`. Escribe la sentencia que suma 1 a la página `/inicio`, o la crea con 1 si no existe.",
        answer: "`INSERT INTO visitas (pagina, total) VALUES ('/inicio', 1) ON CONFLICT (pagina) DO UPDATE SET total = visitas.total + 1;`. `visitas.total` es el valor que ya estaba guardado; `EXCLUDED.total` sería el 1 que intentabas insertar.",
      },
      {
        type: "callout",
        tone: "info",
        text: "PostgreSQL también tiene `MERGE`, el estándar SQL para sincronizar una tabla con otra: insertar, actualizar o borrar según coincidan. Para el caso de una fila que puede existir o no, `ON CONFLICT` es más corto y es lo que verás en casi todos los proyectos.",
      },
      {
        type: "check",
        question: "Ejecutas `INSERT ... ON CONFLICT (email) DO NOTHING` y PostgreSQL responde `there is no unique or exclusion constraint matching the ON CONFLICT specification`. ¿Qué falta?",
        options: [
          "Un `UNIQUE` (o clave primaria) sobre `email`: sin él, PostgreSQL no tiene cómo detectar el choque.",
          "Agregar `RETURNING` al final, para que PostgreSQL sepa qué fila devolver si choca.",
          "Cambiar `DO NOTHING` por `DO UPDATE`, porque `DO NOTHING` solo funciona con claves primarias.",
        ],
        answer: 0,
        explanation: "`ON CONFLICT` funciona sobre una restricción única existente. Crea `UNIQUE (email)` y la sentencia funciona. Esa misma restricción es la que evita duplicados cuando dos sincronizaciones corren a la vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya lees, resumes y escribes datos. Algunas preguntas, sin embargo, necesitan varios pasos o recorrer un árbol, como las subcategorías de una tienda. Para eso están las CTEs.",
      },
    ],
    keyTakeaways: [
      "`RETURNING` devuelve lo que insertaste, cambiaste o borraste, sin otra consulta.",
      "Un `UPDATE` con la condición del estado esperado evita pisar cambios de otros.",
      "`INSERT ... ON CONFLICT DO UPDATE` es el upsert; `EXCLUDED` es la fila que intentabas insertar.",
      "`ON CONFLICT` necesita una restricción `UNIQUE` o clave primaria sobre esas columnas.",
    ],
  },
  {
    slug: "postgresql-ctes-y-consultas-recursivas",
    title: "CTEs y consultas recursivas",
    summary: "Divide consultas difíciles en pasos con nombre usando WITH y recorre árboles de categorías u organigramas con WITH RECURSIVE.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 9,
    module: "Consultar y modificar datos",
    objective: "dividir una consulta en pasos con `WITH` y recorrer un árbol de categorías con `WITH RECURSIVE`.",
    blocks: [
      {
        type: "p",
        text: "Una tienda organiza sus categorías en árbol: Electrónica tiene Computación, que tiene Laptops, que tiene Gamer. Marketing te pide la ruta completa de cada categoría («Electrónica > Computación > Laptops») para el menú. No sabes cuántos niveles hay, así que no puedes escribir un número fijo de JOINs.",
      },
      {
        type: "term",
        term: "CTE",
        definition: "una consulta con nombre que defines con `WITH` al principio y usas después como si fuera una tabla. Sirve para escribir una consulta difícil por pasos.",
      },
      { type: "h2", text: "WITH: una consulta por pasos" },
      {
        type: "code",
        lang: "sql",
        code: `WITH ventas_por_cliente AS (
  SELECT cliente_id, sum(total) AS gastado
  FROM pedidos
  WHERE estado = 'pagado'
  GROUP BY cliente_id
)
SELECT c.email, v.gastado
FROM ventas_por_cliente v
JOIN clientes c ON c.id = v.cliente_id
WHERE v.gastado > 100000;`,
      },
      {
        type: "p",
        text: "Primero calculas el gasto por cliente y le pones nombre; después lo usas. Puedes encadenar varias CTEs separadas por comas, cada una usando las anteriores. Se lee de arriba abajo, como una receta, en lugar de subconsultas metidas unas dentro de otras.",
      },
      {
        type: "check",
        question: "¿Qué ventaja principal tiene escribir esa consulta con `WITH` en lugar de una subconsulta dentro del `FROM`?",
        options: [
          "Siempre es más rápida, porque PostgreSQL ejecuta cada paso del `WITH` en paralelo.",
          "Es más fácil de leer y de revisar, porque cada paso tiene nombre.",
          "Guarda el resultado en una tabla para siempre, así la próxima consulta no lo recalcula.",
        ],
        answer: 1,
        explanation: "Desde la versión 12, PostgreSQL optimiza una CTE simple igual que una subconsulta, así que no suele ser más rápida ni más lenta. La ganancia es la claridad. Y no guarda nada: existe solo durante esa consulta.",
      },
      { type: "h2", text: "WITH RECURSIVE: recorrer un árbol" },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una cadena de mensajes: tú avisas a tus contactos directos, cada uno avisa a los suyos y así sigue hasta que nadie tiene a quién avisar. Una consulta recursiva hace eso: arranca por las raíces y, en cada vuelta, busca los hijos de lo que encontró en la vuelta anterior.",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH RECURSIVE arbol AS (
  -- 1) punto de partida: las categorías raíz
  SELECT id, nombre, 0 AS nivel, nombre AS ruta
  FROM categorias
  WHERE padre_id IS NULL
  UNION ALL
  -- 2) paso que se repite: los hijos de lo encontrado
  SELECT c.id, c.nombre, a.nivel + 1, a.ruta || ' > ' || c.nombre
  FROM categorias c
  JOIN arbol a ON c.padre_id = a.id
)
SELECT nombre, nivel, ruta FROM arbol ORDER BY ruta;`,
      },
      {
        type: "list",
        ordered: true,
        items: [
          "La primera parte (antes de `UNION ALL`) se ejecuta una vez: trae las raíces con nivel 0.",
          "La segunda se repite: une `categorias` con lo que `arbol` encontró en la vuelta anterior y suma 1 al nivel.",
          "`||` concatena texto, así la ruta crece en cada nivel.",
          "Se detiene sola cuando una vuelta no encuentra más hijos.",
        ],
      },
      {
        type: "diagram",
        caption: "Cada vuelta encuentra el siguiente nivel a partir del anterior, hasta que no queda nada.",
        layout: "flow",
        nodes: [
          { label: "Vuelta 0", sub: "Electrónica (raíz)" },
          { label: "Vuelta 1", sub: "Audio, Computación" },
          { label: "Vuelta 2", sub: "Laptops", highlight: true },
          { label: "Vuelta 3", sub: "sin hijos: termina" },
        ],
      },
      {
        type: "check",
        question: "En la consulta de arriba, hay una categoría cuyo `padre_id` apunta a un id que no existe. ¿Aparece en el resultado?",
        options: [
          "Sí, con nivel 0, porque la consulta la trata como raíz al no encontrar a su padre.",
          "No: no es raíz (`padre_id` no es nulo) y ningún nivel la encuentra como hija.",
          "La consulta da error, porque la recursión no puede seguir un `padre_id` inexistente.",
        ],
        answer: 1,
        explanation: "Solo entra lo que es alcanzable desde una raíz. Esa categoría no cumple `padre_id IS NULL` y su padre nunca aparece en `arbol`, así que ninguna vuelta la agrega.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si los datos tienen un ciclo (A es padre de B y B es padre de A), la recursión no termina nunca. PostgreSQL tiene la cláusula `CYCLE id SET es_ciclo USING camino`, que detecta cuando vuelves a un id ya visitado y corta ahí. Úsala si no puedes garantizar que el árbol no tenga ciclos.",
      },
      {
        type: "try",
        prompt: "Tienes `empleados(id, nombre, jefe_id)`. ¿Cómo cambiarías la consulta recursiva para listar a todas las personas que dependen, directa o indirectamente, de la empleada con id 7?",
        answer: "El punto de partida ya no son las raíces: es `SELECT id, nombre FROM empleados WHERE jefe_id = 7` (sus reportes directos). El paso recursivo une `empleados e JOIN equipo t ON e.jefe_id = t.id`. Así cada vuelta baja un nivel en el organigrama.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Con CTEs ya puedes armar consultas por pasos. En la próxima lección vas a usarlas para filtrar rankings: «los dos sueldos más altos de cada departamento», un clásico de entrevistas y de reportes reales.",
      },
    ],
    keyTakeaways: [
      "`WITH` nombra pasos intermedios: la consulta se lee de arriba abajo.",
      "`WITH RECURSIVE` tiene un punto de partida y un paso que se repite hasta no encontrar nada.",
      "Con `||` vas armando la ruta del árbol en cada vuelta.",
      "Si puede haber ciclos, protégete con la cláusula `CYCLE`.",
    ],
    practice: ["postgresql-arbol-de-categorias"],
  },
  {
    slug: "postgresql-funciones-de-ventana-y-distinct-on",
    title: "Rankings: funciones de ventana y DISTINCT ON",
    summary: "Calcula rankings y totales por grupo sin perder el detalle de cada fila, y quédate con «el último de cada uno» usando DISTINCT ON.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 9,
    module: "Consultar y modificar datos",
    objective: "calcular rankings por grupo con funciones de ventana y obtener el último registro de cada cliente con `DISTINCT ON`.",
    blocks: [
      {
        type: "p",
        text: "Recursos humanos pide: «para cada departamento, quiénes tienen los dos sueldos más altos». Con `GROUP BY` obtienes el máximo por departamento, pero pierdes a las personas: te queda una fila por grupo. Aquí necesitas lo contrario: mantener cada fila y, al lado, su posición dentro del grupo.",
      },
      {
        type: "term",
        term: "Función de ventana",
        definition: "un cálculo que mira un grupo de filas relacionadas con la fila actual (su «ventana») sin juntarlas en una sola. Se reconoce por la palabra `OVER`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en la tabla de posiciones de varios grupos de un mundial. Cada equipo sigue teniendo su fila con sus datos, pero al lado aparece su puesto dentro de su grupo. `PARTITION BY` arma los grupos y `ORDER BY` dice cómo se ordenan para dar los puestos.",
      },
      { type: "h2", text: "Numerar dentro de cada grupo" },
      {
        type: "code",
        lang: "sql",
        code: `SELECT departamento, nombre, salario,
       dense_rank() OVER (PARTITION BY departamento
                          ORDER BY salario DESC) AS posicion
FROM empleados;`,
      },
      {
        type: "p",
        text: "`PARTITION BY departamento` reinicia la cuenta en cada departamento. `ORDER BY salario DESC` da el puesto 1 al sueldo más alto. El resultado tiene las mismas filas que `empleados`, con una columna más. Ahora hay que elegir cómo tratar los empates.",
      },
      {
        type: "compare",
        caption: "Tres funciones de ranking con los sueldos 100, 100 y 90",
        columns: ["Puestos que asigna", "Cuándo usarla"],
        rows: [
          { label: "`row_number()`", values: ["1, 2, 3: desempata al azar", "Quieres exactamente N filas por grupo"] },
          { label: "`rank()`", values: ["1, 1, 3: deja un hueco", "Como un podio deportivo"] },
          { label: "`dense_rank()`", values: ["1, 1, 2: sin huecos", "Los N niveles más altos, con empates"] },
        ],
      },
      {
        type: "check",
        question: "Quieres a todas las personas con los dos **niveles** de sueldo más altos; si dos empatan en el primero, igual debe aparecer el siguiente sueldo. ¿Qué función usas?",
        options: [
          "`row_number()`, porque numera de a uno y alcanza con quedarse con los puestos 1 y 2.",
          "`rank()`, porque respeta los empates y después del empate sigue con el siguiente puesto.",
          "`dense_rank()`: los empatados comparten puesto y el siguiente sueldo es el 2, sin huecos.",
        ],
        answer: 2,
        explanation: "Con `rank()`, tras dos empatados en el 1 viene el 3, y filtrar `<= 2` dejaría fuera al segundo nivel de sueldo. `row_number()` cortaría a uno de los empatados.",
      },
      { type: "h2", text: "Filtrar el ranking" },
      {
        type: "p",
        text: "No puedes escribir `WHERE posicion <= 2` en la misma consulta: las funciones de ventana se calculan después del `WHERE`. La solución es la de la lección anterior: calcular el ranking en una CTE y filtrar afuera.",
      },
      {
        type: "code",
        lang: "sql",
        code: `WITH ranking AS (
  SELECT departamento, nombre, salario,
         dense_rank() OVER (PARTITION BY departamento ORDER BY salario DESC) AS posicion
  FROM empleados
)
SELECT * FROM ranking
WHERE posicion <= 2
ORDER BY departamento, posicion, nombre;`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Hay más funciones de ventana: `sum(total) OVER (PARTITION BY cliente_id ORDER BY creado_en)` da un acumulado por cliente, y `lag(total) OVER (...)` trae el valor de la fila anterior, ideal para comparar un mes con el anterior.",
      },
      { type: "h2", text: "DISTINCT ON: el último de cada uno" },
      {
        type: "p",
        text: "Otra pregunta muy común: «el último pedido de cada cliente». Puedes hacerlo con `row_number()` y quedarte con el 1, pero PostgreSQL tiene un atajo propio, `DISTINCT ON`: devuelve la primera fila de cada grupo según el orden que indiques.",
      },
      {
        type: "code",
        lang: "sql",
        code: `SELECT DISTINCT ON (cliente_id) cliente_id, id, total, creado_en
FROM pedidos
ORDER BY cliente_id, creado_en DESC;`,
      },
      {
        type: "try",
        prompt: "En la consulta de arriba, ¿qué cambiarías para obtener el **primer** pedido de cada cliente? ¿Y por qué `cliente_id` tiene que ir primero en el `ORDER BY`?",
        answer: "Cambias `creado_en DESC` por `creado_en ASC`. `cliente_id` va primero porque `DISTINCT ON` exige que el `ORDER BY` empiece por las mismas columnas: así PostgreSQL agrupa por cliente y, dentro de cada uno, el orden de fechas decide cuál es «la primera fila».",
      },
      {
        type: "check",
        question: "¿Qué devuelve `row_number() OVER (PARTITION BY cliente_id ORDER BY creado_en DESC)` para el pedido más reciente de cada cliente?",
        options: [
          "1, porque es el primero en ese orden dentro de su cliente.",
          "El total de pedidos del cliente, porque cuenta las filas de cada partición.",
          "El número de fila en toda la tabla, ordenada por fecha de más nueva a más vieja.",
        ],
        answer: 0,
        explanation: "La numeración se reinicia en cada cliente (`PARTITION BY`) y sigue el orden indicado: el más reciente recibe el 1. Filtrar por `= 1` da lo mismo que el `DISTINCT ON` de arriba.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya escribes consultas de nivel profesional. Pero cuando la tabla pase de mil filas a cincuenta millones, algunas van a tardar segundos. Para entender por qué, hay que mirar cómo funciona PostgreSQL por dentro.",
      },
    ],
    keyTakeaways: [
      "Las funciones de ventana calculan por grupo sin juntar las filas; se reconocen por `OVER`.",
      "`row_number`, `rank` y `dense_rank` difieren en cómo tratan los empates.",
      "Para filtrar un ranking, calcúlalo en una CTE y filtra afuera.",
      "`DISTINCT ON` devuelve la primera fila de cada grupo según el `ORDER BY`.",
    ],
    practice: ["postgresql-top-salarios-por-departamento"],
  },
  // ─────────────────────────── Rápido aunque crezca ───────────────────────────
  {
    slug: "postgresql-por-dentro-procesos-memoria-y-wal",
    title: "Por dentro: procesos, memoria y WAL",
    summary: "Un proceso por conexión, una caché compartida y un registro que se escribe antes que los datos: así funciona PostgreSQL por dentro.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "Rápido aunque crezca",
    objective: "explicar por qué cada conexión a PostgreSQL es cara y cómo no se pierden datos confirmados si se corta la luz.",
    blocks: [
      {
        type: "p",
        text: "Tu API anda bien hasta que la escalas a 30 copias, cada una con 20 conexiones abiertas. De pronto la base usa mucha más memoria y aparece `too many connections`. Otro día se corta la luz del servidor y, al volver, no falta ni un pedido confirmado. Las dos cosas se explican con tres piezas internas.",
      },
      { type: "h2", text: "Un proceso por cada conexión" },
      {
        type: "term",
        term: "Backend",
        definition: "el proceso del sistema operativo que PostgreSQL crea para atender una conexión. Cada cliente conectado tiene el suyo, que vive hasta que se desconecta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como un banco que asigna un empleado exclusivo a cada cliente que entra, aunque ese cliente esté solo sentado esperando. Si llegan mil clientes, hacen falta mil empleados, cada uno con su escritorio. Por eso conviene que la gente entre, haga su trámite y libere al empleado.",
      },
      {
        type: "p",
        text: "Crear un proceso lleva tiempo y cada uno consume memoria propia, aunque no haga nada. Por eso un servidor no aguanta miles de conexiones directas: el límite lo pone `max_connections` (100 por defecto). La solución, que verás en producción, es reutilizar pocas conexiones con un **pool**.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- ¿Quién está conectado y qué hace?
SELECT pid, usename, state, now() - query_start AS hace, left(query, 50) AS consulta
FROM pg_stat_activity
WHERE backend_type = 'client backend'
ORDER BY query_start;`,
        caption: "`state = 'idle'` es una conexión abierta que no hace nada, pero igual ocupa su proceso.",
      },
      {
        type: "check",
        question: "Tienes 30 copias de tu API, cada una con un pool de 20 conexiones, y `max_connections = 100`. ¿Qué pasa al arrancarlas todas?",
        options: [
          "Nada: las conexiones quietas no cuentan para `max_connections`, solo las que están consultando.",
          "Intentan abrir 600 conexiones; pasadas las 100, el resto falla con `too many connections`.",
          "PostgreSQL crea más procesos automáticamente hasta 600 y solo avisa en el log que pasó el límite.",
        ],
        answer: 1,
        explanation: "Cada conexión, ocupada o quieta, es un proceso y cuenta para el límite. 30 × 20 = 600. Hay que achicar los pools o poner un pooler como PgBouncer delante.",
      },
      { type: "h2", text: "Memoria: la caché compartida" },
      {
        type: "term",
        term: "Shared buffers",
        definition: "una zona de memoria compartida por todos los procesos donde PostgreSQL guarda las partes de las tablas usadas hace poco, para no leerlas del disco cada vez.",
      },
      {
        type: "p",
        text: "Los datos están en disco, en bloques de 8 KB llamados **páginas**. Para leer una fila, PostgreSQL trae su página a los shared buffers. Si otra consulta la necesita, ya está en memoria: es mucho más rápido. Además, cada consulta usa memoria propia para ordenar (`work_mem`).",
      },
      { type: "h2", text: "WAL: primero se anota, después se hace" },
      {
        type: "term",
        term: "WAL (Write-Ahead Log)",
        definition: "un registro donde PostgreSQL anota cada cambio antes de aplicarlo a las tablas. Si algo falla, lo relee y rehace lo que faltaba.",
      },
      {
        type: "diagram",
        caption: "Al hacer COMMIT solo hace falta que el WAL esté en disco; las tablas se actualizan después, con calma.",
        layout: "flow",
        nodes: [
          { label: "UPDATE + COMMIT", sub: "tu transacción" },
          { label: "Se anota en el WAL", sub: "y se fuerza a disco", highlight: true },
          { label: "«Listo» al cliente", sub: "el cambio ya es seguro" },
          { label: "Checkpoint", sub: "pasa las páginas a disco" },
        ],
      },
      {
        type: "p",
        text: "Escribir al final de un registro es mucho más rápido que actualizar páginas sueltas en distintas partes del disco. Cada cierto tiempo, un **checkpoint** pasa todas las páginas modificadas a sus archivos. Si se corta la luz, al reiniciar PostgreSQL relee el WAL desde el último checkpoint y rehace lo confirmado.",
      },
      {
        type: "try",
        prompt: "Un pedido hace `COMMIT`, el cliente recibe «listo» y un segundo después se corta la luz, antes del checkpoint. Las páginas de la tabla todavía no tienen el pedido. ¿Se perdió?",
        answer: "No. El cambio estaba en el WAL, que se forzó a disco antes de responder «listo». Al arrancar, PostgreSQL relee el WAL y aplica el pedido a la tabla. Por eso el disco donde vive el WAL tiene que ser rápido y confiable.",
      },
      {
        type: "callout",
        tone: "info",
        text: "El WAL también es la materia prima de las réplicas y de los backups que permiten volver a un minuto exacto del pasado. Lo vas a reencontrar en la lección de backups.",
      },
      {
        type: "check",
        question: "¿Por qué PostgreSQL puede responder rápido a un `COMMIT` sin escribir en ese momento las páginas de la tabla?",
        options: [
          "Porque guarda el cambio solo en memoria y confía en que no se corte la luz antes de escribirlo.",
          "Porque el cambio ya quedó anotado en el WAL en disco, y con eso puede reconstruirlo.",
          "Porque las páginas se escriben en la memoria del cliente.",
        ],
        answer: 1,
        explanation: "La regla es «primero el registro». Mientras el WAL esté en disco, el cambio es recuperable; las páginas pueden esperar al próximo checkpoint.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ahora sabes que leer del disco es lo caro. La herramienta principal para leer menos es el índice: en la próxima lección vas a ver cómo un índice encuentra una fila entre millones sin leer la tabla entera.",
      },
    ],
    keyTakeaways: [
      "Cada conexión es un proceso con memoria propia: miles de conexiones directas no escalan.",
      "Los shared buffers guardan en memoria las páginas usadas hace poco.",
      "El WAL anota cada cambio antes de aplicarlo; con él, un COMMIT no se pierde si se corta la luz.",
      "Los checkpoints pasan las páginas modificadas a disco cada cierto tiempo.",
    ],
  },
  {
    slug: "postgresql-indices-btree",
    title: "Índices B-tree: encontrar sin leer todo",
    summary: "Qué es un índice, cómo funciona el B-tree, en qué orden poner las columnas de un índice compuesto y cómo crearlo sin frenar producción.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 8,
    module: "Rápido aunque crezca",
    objective: "crear un índice B-tree, elegir el orden de columnas de uno compuesto y crearlo en producción sin bloquear escrituras.",
    blocks: [
      {
        type: "p",
        text: "El login de tu app busca `WHERE email = 'ana@ejemplo.com'` en una tabla de 5 millones de usuarios. Con mil usuarios era instantáneo; ahora tarda casi un segundo, porque PostgreSQL revisa las filas una por una hasta encontrar la que coincide. Multiplicado por cientos de logins por minuto, la base se satura.",
      },
      {
        type: "term",
        term: "Índice",
        definition: "una estructura aparte, ordenada, que dice dónde está cada valor de una columna. Permite ir directo a las filas que buscas sin leer la tabla entera.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es el índice alfabético al final de un libro de cocina: buscas «lentejas» y te dice «página 214». Sin él, hojeas el libro entero. Donde se rompe: cada receta nueva obliga a actualizar el índice, así que tener índices de más hace más lento cada `INSERT`.",
      },
      { type: "h2", text: "Cómo funciona un B-tree" },
      {
        type: "term",
        term: "B-tree",
        definition: "el tipo de índice por defecto de PostgreSQL: un árbol ordenado que en pocos saltos llega a cualquier valor, aunque haya millones.",
      },
      {
        type: "diagram",
        caption: "Para encontrar un email, el B-tree baja unos pocos niveles en lugar de revisar millones de filas.",
        layout: "nested",
        root: {
          label: "Raíz",
          sub: "a–m | n–z",
          children: [
            { label: "Rama a–m", sub: "a–f | g–m", children: [{ label: "Hoja a–f", sub: "ana@… → fila 81.233", highlight: true }] },
            { label: "Rama n–z", sub: "n–s | t–z" },
          ],
        },
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX usuarios_email_idx ON usuarios (email);
SELECT * FROM usuarios WHERE email = 'ana@ejemplo.com';    -- igualdad

CREATE INDEX pedidos_creado_idx ON pedidos (creado_en);
SELECT * FROM pedidos WHERE creado_en >= '2026-12-01';      -- rango
SELECT * FROM pedidos ORDER BY creado_en DESC LIMIT 20;     -- orden`,
      },
      {
        type: "p",
        text: "Como el B-tree está ordenado, sirve para igualdad, para rangos (`>`, `<`, `BETWEEN`) y para devolver filas ya ordenadas. Recuerda: las claves primarias y los `UNIQUE` ya crean el suyo. Las columnas con clave foránea, no.",
      },
      {
        type: "check",
        question: "La tabla `productos` tiene 300 filas y no tiene índice en `categoria`. ¿Vale la pena crearlo?",
        options: [
          "Sí, siempre hay que indexar todas las columnas que se filtran, sin importar el tamaño de la tabla.",
          "Probablemente no: leer 300 filas es casi instantáneo y el índice sumaría trabajo a cada escritura.",
          "No, porque los índices solo funcionan con columnas numéricas, y `categoria` es de texto.",
        ],
        answer: 1,
        explanation: "En tablas chicas, leerlas enteras es tan rápido que PostgreSQL ni usaría el índice. Los índices se justifican cuando la tabla es grande y la consulta busca pocas filas.",
      },
      { type: "h2", text: "Índices de varias columnas: el orden importa" },
      {
        type: "p",
        text: "Si tu consulta más frecuente es «los pedidos de este cliente, del más nuevo al más viejo», un índice en `(cliente_id, creado_en DESC)` la resuelve entera. Funciona como una guía telefónica ordenada por apellido y después por nombre: buscar por apellido es fácil; buscar solo por nombre, no.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX pedidos_cliente_fecha_idx ON pedidos (cliente_id, creado_en DESC);

SELECT id, total FROM pedidos
WHERE cliente_id = 42
ORDER BY creado_en DESC
LIMIT 10;`,
      },
      {
        type: "callout",
        tone: "tip",
        text: "Regla práctica: primero las columnas que comparas con `=`, después la de rango u orden. Desde la versión 18, PostgreSQL a veces puede usar el índice aunque no filtres por la primera columna (lo llama «skip scan»), pero solo es eficiente si esa columna tiene pocos valores distintos. No diseñes contando con eso.",
      },
      {
        type: "try",
        prompt: "Tienes el índice `(cliente_id, creado_en)`. ¿Cuáles de estas consultas lo aprovechan bien? (a) `WHERE cliente_id = 5`, (b) `WHERE cliente_id = 5 AND creado_en > '2026-01-01'`, (c) `WHERE creado_en > '2026-01-01'`.",
        answer: "(a) y (b) sí: empiezan por la primera columna. (c) no de forma eficiente: es como buscar en la guía solo por nombre. Para (c) necesitarías un índice que empiece por `creado_en`.",
      },
      { type: "h2", text: "Crear índices en producción" },
      {
        type: "p",
        text: "Un `CREATE INDEX` normal bloquea las escrituras de la tabla mientras se construye, y en una tabla grande eso puede ser varios minutos sin poder crear pedidos. En producción se usa `CREATE INDEX CONCURRENTLY`: tarda más, pero la app sigue funcionando.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`CONCURRENTLY` no puede ir dentro de una transacción (`BEGIN ... COMMIT`), y muchas herramientas de migraciones envuelven cada migración en una. Si falla a mitad, deja un índice marcado `INVALID` que hay que borrar y volver a crear.",
      },
      {
        type: "check",
        question: "Una tabla de pedidos tiene 12 índices y los `INSERT` se volvieron lentos. ¿Qué es lo primero que revisarías?",
        options: [
          "Si hay índices que nadie usa: cada uno se actualiza en cada `INSERT`.",
          "Si falta algún índice más, porque los `INSERT` también buscan por índice antes de escribir.",
          "Si el disco tiene espacio libre, ya que un disco lleno frena cada escritura.",
        ],
        answer: 0,
        explanation: "Cada índice es una copia ordenada que se mantiene en cada escritura. La vista `pg_stat_user_indexes` muestra cuántas veces se usó cada uno (`idx_scan`); uno en cero tras semanas probablemente sobra.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "El B-tree resuelve la mayoría de los casos, pero no sirve para buscar dentro de un `jsonb`, ni para texto parecido, ni para rangos que se solapan. Para eso PostgreSQL tiene otros tipos de índice.",
      },
    ],
    keyTakeaways: [
      "Un índice evita leer la tabla entera; el B-tree sirve para igualdad, rangos y orden.",
      "En índices compuestos van primero las columnas con `=`, después la de rango u orden.",
      "Cada índice encarece las escrituras: crea los que tus consultas usan y borra los que no.",
      "En producción, `CREATE INDEX CONCURRENTLY`, fuera de una transacción.",
    ],
  },
  {
    slug: "postgresql-indices-gin-gist-brin-y-parciales",
    title: "Más índices: GIN, GiST, BRIN, parciales y de expresión",
    summary: "Elige el índice según la consulta: GIN para JSONB y texto, GiST para rangos, BRIN para tablas enormes, y parciales o de expresión.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 9,
    module: "Rápido aunque crezca",
    objective: "elegir el tipo de índice adecuado para búsquedas en JSONB, texto parecido, rangos y tablas enormes ordenadas por fecha.",
    blocks: [
      {
        type: "p",
        text: "Tienes tres consultas lentas: productos con `atributos @> '{\"marca\": \"Acme\"}'`, clientes cuyo nombre contiene «gonz» y los pedidos pendientes de los últimos días. Un B-tree no ayuda en ninguna. No es que falte un índice: falta el índice adecuado para cada pregunta.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una biblioteca no tiene un solo fichero. Tiene uno por autor (ordenado), uno por palabras clave (cada palabra apunta a muchos libros) y un cartel por estantería que dice «libros de 1990 a 1995». Cada fichero sirve para un tipo de búsqueda; los índices de PostgreSQL son lo mismo.",
      },
      { type: "h2", text: "GIN: muchos valores por fila" },
      {
        type: "term",
        term: "GIN",
        definition: "un índice «invertido»: para cada elemento (una clave de JSON, una etiqueta, un pedazo de texto) guarda la lista de filas que lo contienen. Ideal para `jsonb`, arrays y búsqueda de texto.",
      },
      {
        type: "code",
        lang: "sql",
        code: `-- JSONB con @>: la clase jsonb_path_ops es más compacta
CREATE INDEX productos_atributos_gin
  ON productos USING gin (atributos jsonb_path_ops);

-- Texto parecido o que contiene: LIKE '%gonz%' con trigramas
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX clientes_nombre_trgm
  ON clientes USING gin (nombre gin_trgm_ops);`,
      },
      {
        type: "p",
        text: "`jsonb_path_ops` es una variante más chica y rápida del índice GIN para `jsonb`, pero solo acelera el operador `@>`; si también usas `?`, crea el GIN sin esa opción. La extensión `pg_trgm` parte el texto en trozos de tres letras, y eso permite acelerar `LIKE '%gonz%'` e `ILIKE`.",
      },
      {
        type: "check",
        question: "Tu buscador filtra con `atributos @> '{\"color\": \"rojo\"}'` sobre 20 millones de productos. ¿Qué índice creas?",
        options: [
          "Un B-tree sobre `atributos`, que es el índice que PostgreSQL usa por defecto.",
          "Un GIN sobre `atributos`, por ejemplo con `jsonb_path_ops`.",
          "Un índice sobre `id`, porque así cada fila se encuentra más rápido al revisar el JSON.",
        ],
        answer: 1,
        explanation: "Un B-tree compara valores enteros, no «contiene». GIN indexa cada pedazo del JSON y responde `@>` sin leer la tabla.",
      },
      { type: "h2", text: "GiST y BRIN" },
      {
        type: "compare",
        caption: "Qué índice elegir según la consulta",
        columns: ["Sirve para", "Ejemplo"],
        rows: [
          { label: "B-tree", values: ["Igualdad, rangos y orden", "`email = $1`, `ORDER BY creado_en`"] },
          { label: "GIN", values: ["Valores dentro de la fila", "`jsonb @>`, arrays, `LIKE '%texto%'`"] },
          { label: "GiST", values: ["Cosas que se solapan o están cerca", "Rangos de reservas, mapas con PostGIS"] },
          { label: "BRIN", values: ["Tablas enormes ordenadas físicamente", "Eventos que solo se insertan por fecha"] },
        ],
      },
      {
        type: "p",
        text: "**GiST** ya lo usaste: la restricción `EXCLUDE` de las reservas crea uno. **BRIN** es diminuto: guarda solo el valor mínimo y máximo de cada grupo de páginas. Funciona cuando las filas están en disco en el mismo orden que la columna, como `creado_en` en una tabla de logs donde solo se agregan filas nuevas.",
      },
      { type: "h2", text: "Índices parciales y de expresión" },
      {
        type: "term",
        term: "Índice parcial",
        definition: "un índice que solo incluye las filas que cumplen un `WHERE`. Si buscas casi siempre los pedidos pendientes, indexas solo esos: queda chico y rápido.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE INDEX CONCURRENTLY pedidos_pendientes_idx
  ON pedidos (creado_en) WHERE estado = 'pendiente';

-- De expresión: indexa el resultado de una función
CREATE UNIQUE INDEX usuarios_email_lower_uk ON usuarios (lower(email));
SELECT id FROM usuarios WHERE lower(email) = lower('Ana@Ejemplo.com');`,
      },
      {
        type: "p",
        text: "Para que PostgreSQL use un índice parcial, la consulta tiene que incluir la misma condición (`WHERE estado = 'pendiente'`). Con el de expresión pasa algo parecido: si indexas `lower(email)`, la consulta debe filtrar por `lower(email)`, no por `email` a secas.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error frecuente: crear un índice en `email` y buscar con `WHERE lower(email) = ...`. El índice no se usa, porque guarda `email` tal cual y la consulta pregunta por otra cosa. El índice y la consulta tienen que hablar de la misma expresión.",
      },
      {
        type: "try",
        prompt: "De 40 millones de productos, solo 2 millones están activos, y la pantalla principal muestra `WHERE activo ORDER BY creado_en DESC LIMIT 50`. ¿Qué índice propones y cómo lo creas sin frenar la tienda?",
        answer: "Un índice parcial: `CREATE INDEX CONCURRENTLY productos_activos_creado_idx ON productos (creado_en) WHERE activo;`. Solo incluye los activos, así que ocupa una fracción del tamaño, ya está ordenado por fecha y `CONCURRENTLY` evita bloquear escrituras.",
      },
      {
        type: "check",
        question: "Tienes un índice parcial `ON pedidos (creado_en) WHERE estado = 'pendiente'`. ¿Cuál de estas consultas puede usarlo?",
        options: [
          "`SELECT * FROM pedidos WHERE creado_en > now() - interval '1 day' ORDER BY creado_en DESC;`",
          "`SELECT * FROM pedidos WHERE estado = 'pendiente' AND creado_en > now() - interval '1 day';`",
          "`SELECT * FROM pedidos WHERE estado = 'pagado' AND creado_en > now() - interval '1 day';`",
        ],
        answer: 1,
        explanation: "El índice solo contiene pedidos pendientes. Solo sirve si la consulta pide lo mismo; la primera también traería pedidos pagados, que no están en el índice.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué índices existen. Pero ¿cómo sabes si PostgreSQL usa el que creaste, o por qué una consulta sigue lenta? Para eso está `EXPLAIN ANALYZE`, la herramienta de diagnóstico más importante de esta ruta.",
      },
    ],
    keyTakeaways: [
      "GIN para `jsonb`, arrays y texto que contiene (con `pg_trgm`).",
      "GiST para rangos y geometría; BRIN para tablas enormes ordenadas por fecha.",
      "Un índice parcial indexa solo las filas que cumplen un `WHERE`: chico y rápido.",
      "La consulta debe usar la misma condición o expresión que el índice para aprovecharlo.",
    ],
    practice: ["postgresql-indices-jsonb-y-parcial"],
  },
  {
    slug: "postgresql-explain-analyze-leer-planes",
    title: "EXPLAIN ANALYZE: por qué una consulta es lenta",
    summary: "Lee planes de ejecución, compara filas estimadas y reales, y encuentra con pg_stat_statements las consultas que más tiempo consumen.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 9,
    module: "Rápido aunque crezca",
    objective: "leer un plan de `EXPLAIN ANALYZE`, detectar una mala estimación y encontrar las consultas que más tiempo consumen.",
    blocks: [
      {
        type: "p",
        text: "Creaste un índice y la consulta sigue tardando dos segundos. ¿PostgreSQL lo está usando? ¿Lee de disco o de memoria? ¿Dónde se va el tiempo? Adivinar lleva a crear índices al azar. Lo profesional es preguntarle a la base cómo resolvió la consulta.",
      },
      {
        type: "term",
        term: "Planificador",
        definition: "la parte de PostgreSQL que, antes de ejecutar una consulta, elige cómo hacerlo: qué índice usar, en qué orden unir tablas. Decide según estimaciones de cuántas filas hay.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como una app de mapas: tú dices a dónde ir y ella elige la ruta según lo que cree del tráfico. `EXPLAIN` te muestra la ruta elegida; `EXPLAIN ANALYZE` hace el viaje y te dice cuánto tardó cada tramo. Si la app creía que la avenida estaba libre y había un embotellamiento, el problema es la información, no el auto.",
      },
      { type: "h2", text: "Pedir el plan" },
      {
        type: "code",
        lang: "sql",
        code: `EXPLAIN ANALYZE
SELECT id, total FROM pedidos
WHERE cliente_id = 42
ORDER BY creado_en DESC
LIMIT 10;`,
      },
      {
        type: "code",
        lang: "text",
        code: `Limit  (actual time=0.031..0.045 rows=10 loops=1)
  ->  Index Scan using pedidos_cliente_fecha_idx on pedidos
        (cost=0.43..85.10 rows=212 width=16) (actual time=0.030..0.042 rows=10 loops=1)
        Index Cond: (cliente_id = 42)
        Buffers: shared hit=5
Planning Time: 0.2 ms
Execution Time: 0.07 ms`,
        caption: "Se lee de adentro hacia afuera: lo más indentado se ejecuta primero.",
      },
      {
        type: "list",
        items: [
          "**Index Scan using ...**: usó el índice. Si dijera **Seq Scan**, leyó la tabla entera.",
          "**rows=212** (estimado) frente a **actual ... rows=10** (real): cuántas filas creyó y cuántas hubo.",
          "**cost=0.43..85.10**: el costo estimado en unidades internas. Sirve para comparar planes entre sí; no son milisegundos.",
          "**Buffers: shared hit=5**: leyó 5 páginas y todas estaban en memoria. `read` serían lecturas de disco.",
          "**Execution Time**: lo que tardó de verdad.",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "`EXPLAIN ANALYZE` **ejecuta** la consulta. Con un `SELECT` no pasa nada, pero con un `DELETE` o `UPDATE` los cambios ocurren de verdad. Para analizarlos, envuélvelos: `BEGIN; EXPLAIN ANALYZE DELETE ...; ROLLBACK;`.",
      },
      {
        type: "check",
        question: "El plan de una consulta sobre una tabla de 30 filas dice `Seq Scan`, aunque existe un índice. ¿Es un problema?",
        options: [
          "Sí: siempre hay que forzar el uso del índice, porque un `Seq Scan` lee filas de más y es lento.",
          "No: con tan pocas filas, leer la tabla entera es lo más rápido y el planificador lo sabe.",
          "Sí: significa que el índice está roto y hay que reconstruirlo con `REINDEX`.",
        ],
        answer: 1,
        explanation: "Un `Seq Scan` no es malo en sí. En tablas chicas, o cuando la consulta devuelve buena parte de las filas, leer todo de corrido es más barato que saltar por el índice.",
      },
      { type: "h2", text: "El diagnóstico clave: estimado contra real" },
      {
        type: "p",
        text: "Cuando el plan estima 10 filas y en la realidad son 500.000, el planificador eligió su ruta con información equivocada. Lo primero es actualizar las estadísticas con `ANALYZE pedidos;`. Normalmente lo hace solo el proceso de mantenimiento automático, pero después de una carga masiva puede ir atrasado.",
      },
      {
        type: "term",
        term: "Estadísticas",
        definition: "un resumen que PostgreSQL guarda de cada tabla: cuántas filas tiene, qué valores son comunes. El planificador las usa para estimar. Se actualizan con `ANALYZE`.",
      },
      {
        type: "try",
        prompt: "Un plan muestra `Seq Scan on clientes (rows=1) (actual rows=1)` dentro de una consulta que tarda 3 segundos, con `Filter: (lower(email) = 'ana@ejemplo.com')` y `Rows Removed by Filter: 4999999`. Hay un índice en `email`. ¿Qué pasa y cómo lo arreglas?",
        answer: "La estimación está bien, pero leyó 5 millones de filas para quedarse con una: el índice en `email` no sirve porque la consulta filtra por `lower(email)`. Solución: un índice de expresión sobre `lower(email)`, o guardar el email ya en minúsculas y filtrar por `email`.",
      },
      { type: "h2", text: "¿Qué consulta mirar primero?" },
      {
        type: "p",
        text: "En una app real hay cientos de consultas distintas. La extensión `pg_stat_statements` registra cada una (agrupando las que solo cambian en los valores) con cuántas veces se ejecutó y cuánto tiempo sumó. Debe activarse en la configuración del servidor; los servicios gestionados suelen traerla lista.",
      },
      {
        type: "code",
        lang: "sql",
        code: `CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT left(query, 60) AS consulta, calls,
       round(total_exec_time) AS total_ms,
       round(mean_exec_time::numeric, 1) AS media_ms
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;`,
      },
      {
        type: "check",
        question: "En `pg_stat_statements` ves una consulta A que tarda 2 segundos y se ejecuta 10 veces al día, y una B que tarda 20 ms y se ejecuta 500.000 veces al día. ¿Cuál optimizas primero?",
        options: [
          "A, porque es la más lenta y cada ejecución deja al usuario esperando dos segundos.",
          "B, porque en total consume mucho más tiempo de la base (unas 2,8 horas al día contra 20 segundos).",
          "Ninguna: 20 ms ya es rápido y 2 segundos para un reporte diario es aceptable.",
        ],
        answer: 1,
        explanation: "Lo que satura la base es el tiempo total. B suma 500.000 × 20 ms = 10.000 segundos al día; A, 20 segundos. Bajar B a 5 ms libera muchísimo más que arreglar A. Por eso se ordena por `total_exec_time`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes hacer que una consulta sea rápida. El siguiente desafío es que muchas personas cambien datos al mismo tiempo sin que el saldo de una cuenta quede mal. Eso empieza por las transacciones.",
      },
    ],
    keyTakeaways: [
      "`EXPLAIN` muestra el plan; `EXPLAIN ANALYZE` lo ejecuta y da tiempos y filas reales.",
      "Si las filas estimadas y reales difieren mucho, actualiza las estadísticas con `ANALYZE`.",
      "Con `UPDATE` o `DELETE`, analiza dentro de `BEGIN` y `ROLLBACK`.",
      "`pg_stat_statements` muestra qué consultas consumen más tiempo total: empieza por ahí.",
    ],
  },
  // ───────────────────────── Muchos usuarios a la vez ─────────────────────────
  {
    slug: "postgresql-transacciones-y-aislamiento",
    title: "Transacciones y niveles de aislamiento",
    summary: "Agrupa cambios que deben ocurrir juntos con BEGIN y COMMIT, y elige el nivel de aislamiento según cuánto riesgo aceptas.",
    skillId: "postgresql",
    level: "intermedio",
    minutes: 9,
    module: "Muchos usuarios a la vez",
    objective: "agrupar cambios en una transacción y elegir entre los niveles de aislamiento de PostgreSQL según el riesgo de cada operación.",
    blocks: [
      {
        type: "p",
        text: "Una billetera virtual transfiere $5.000 de Ana a Bruno: resta a una cuenta y suma a la otra. Si el servidor se cae entre los dos pasos, Ana perdió plata y Bruno no la recibió. Y si en ese mismo instante otra transferencia lee el saldo de Ana, ¿qué número ve?",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios que PostgreSQL trata como uno solo: se aplican todos juntos (`COMMIT`) o no se aplica ninguno (`ROLLBACK`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Es como el pago en una tienda: das la plata y recibes el producto. Si una de las dos cosas no ocurre, se deshace todo. Nadie se va con el producto sin pagar, ni con la plata cobrada y sin producto.",
      },
      { type: "h2", text: "BEGIN, COMMIT y ROLLBACK" },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;
UPDATE cuentas SET saldo = saldo - 5000 WHERE id = 1;  -- Ana
UPDATE cuentas SET saldo = saldo + 5000 WHERE id = 2;  -- Bruno
COMMIT;   -- recién aquí los cambios son visibles y definitivos`,
      },
      {
        type: "p",
        text: "Si algo falla en el medio (un `CHECK (saldo >= 0)` que no se cumple, un corte de luz), la transacción se deshace entera. Además, mientras no hagas `COMMIT`, nadie más ve tus cambios a medio hacer. Sin `BEGIN`, cada sentencia es su propia transacción.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Si una sentencia falla dentro de una transacción, PostgreSQL rechaza todas las siguientes con `current transaction is aborted` hasta que hagas `ROLLBACK`. No es un bug: te protege de seguir sobre datos a medio hacer.",
      },
      {
        type: "check",
        question: "En la transferencia, el primer `UPDATE` funciona y el segundo falla porque la cuenta 2 está bloqueada por una regla. ¿Cómo queda el saldo de Ana después del `ROLLBACK`?",
        options: [
          "Con $5.000 menos, porque ese `UPDATE` sí funcionó y ya quedó escrito en la tabla.",
          "Igual que antes: el `ROLLBACK` deshace todo lo de la transacción.",
          "Depende de si el servidor tiene WAL activado, que es lo que permite deshacer cambios.",
        ],
        answer: 1,
        explanation: "Todo o nada: el primer cambio nunca se confirmó, así que se deshace con el resto.",
      },
      { type: "h2", text: "Qué ve cada transacción: aislamiento" },
      {
        type: "term",
        term: "Nivel de aislamiento",
        definition: "cuánto te protege PostgreSQL de los cambios que otras transacciones confirman mientras la tuya está en curso. Más protección es más seguro, pero puede obligarte a reintentar.",
      },
      {
        type: "compare",
        caption: "Los tres niveles reales de PostgreSQL",
        columns: ["Qué ves", "Cuándo usarlo"],
        rows: [
          { label: "`READ COMMITTED` (por defecto)", values: ["Cada sentencia ve lo confirmado hasta ese momento", "La mayoría de las operaciones"] },
          { label: "`REPEATABLE READ`", values: ["Toda la transacción ve una foto fija del inicio", "Reportes que deben cuadrar entre sí"] },
          { label: "`SERIALIZABLE`", values: ["Como si las transacciones fueran de a una", "Reglas que cruzan varias filas, dinero"] },
        ],
      },
      {
        type: "p",
        text: "Con `READ COMMITTED`, si lees el saldo, otra transacción lo cambia y lo vuelves a leer, ves dos números distintos. Para la transferencia de arriba no es un problema, porque `saldo = saldo - 5000` se calcula sobre el valor actual. Sí lo es si lees el saldo, decides en tu app y después escribes.",
      },
      {
        type: "try",
        prompt: "Una clínica exige al menos un médico de guardia. Dos médicos de guardia piden la baja a la vez: cada transacción cuenta «hay 2 de guardia», decide que puede irse y actualiza su propia fila. ¿Qué pasa con `READ COMMITTED`? ¿Y con `SERIALIZABLE`?",
        answer: "Con `READ COMMITTED` ambas ven 2, ambas confirman y quedan 0 médicos de guardia: ninguna tocó la fila de la otra, así que nada las frenó. Con `SERIALIZABLE`, PostgreSQL detecta que el resultado no coincide con ningún orden de a una y cancela una de las dos con un error de serialización.",
      },
      { type: "h2", text: "Reintentar es parte del trato" },
      {
        type: "p",
        text: "En `REPEATABLE READ` y `SERIALIZABLE`, PostgreSQL puede cancelar tu transacción con el código de error `40001` (`could not serialize access`). No es una falla: es la base evitando una inconsistencia. Tu app tiene que capturar ese código y volver a ejecutar la transacción completa desde el `BEGIN`.",
      },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN ISOLATION LEVEL SERIALIZABLE;
SELECT count(*) FROM guardias WHERE turno = 'noche' AND activo;
UPDATE guardias SET activo = false WHERE medico_id = 17 AND turno = 'noche';
COMMIT;  -- puede fallar con 40001: la app reintenta desde BEGIN`,
      },
      {
        type: "check",
        question: "Tu app usa `SERIALIZABLE` y a veces recibe el error `40001`. ¿Qué debería hacer?",
        options: [
          "Mostrar «error interno» y abandonar, porque `40001` indica que los datos quedaron dañados.",
          "Volver a ejecutar la transacción completa, idealmente con un número máximo de intentos.",
          "Repetir solo la sentencia que falló, dentro de la misma transacción, hasta que pase.",
        ],
        answer: 1,
        explanation: "La transacción entera se canceló, así que hay que repetirla desde el principio, releyendo los datos. Repetir una sola sentencia no tiene sentido: el resto ya se deshizo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "¿Cómo hace PostgreSQL para que cada transacción vea «su foto» sin frenar a las demás? Guarda varias versiones de cada fila. Esa idea explica por qué una tabla crece aunque borres datos, y qué hace VACUUM.",
      },
    ],
    keyTakeaways: [
      "Una transacción aplica todos sus cambios juntos (`COMMIT`) o ninguno (`ROLLBACK`).",
      "Tras un error dentro de una transacción, hay que hacer `ROLLBACK` antes de seguir.",
      "`READ COMMITTED` es el nivel por defecto; `SERIALIZABLE` protege reglas que cruzan varias filas.",
      "Con `REPEATABLE READ` o `SERIALIZABLE`, tu app debe reintentar ante el error `40001`.",
    ],
  },
];

export default lessons;
