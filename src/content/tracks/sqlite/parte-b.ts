import type { Lesson } from "../../types";

/** SQLite: Desde tu aplicación y Transacciones y concurrencia (lecciones 8–14). Ver docs/curriculum/sqlite.md */
const lessons: Lesson[] = [
  {
    slug: "sqlite-desde-python-y-node",
    title: "SQLite desde Python y Node.js",
    summary: "Abre una base desde Python o Node.js, consulta con parámetros en lugar de pegar texto y reutiliza sentencias preparadas.",
    skillId: "sqlite",
    level: "principiante",
    minutes: 8,
    module: "Desde tu aplicación",
    objective: "abrir una base desde Python o Node.js, ejecutar consultas con parámetros y usar sentencias preparadas.",
    blocks: [
      {
        type: "p",
        text: "Hasta ahora escribiste SQL a mano en la CLI. Pero tu app de tareas necesita guardar lo que el usuario escribe en un formulario y mostrarle su lista. Eso lo hace tu código: abre la base, arma la consulta con los datos del usuario y recorre los resultados.",
      },
      {
        type: "term",
        term: "Driver",
        definition: "la biblioteca que conecta tu lenguaje de programación con la base de datos. En Python es el módulo `sqlite3`; en Node.js, el módulo `node:sqlite` o paquetes como `better-sqlite3`.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "El driver es como un intérprete en una reunión: tu programa habla Python o JavaScript, SQLite habla SQL, y el driver traduce en ambos sentidos. Te entrega las filas como objetos de tu lenguaje, listos para usar.",
      },
      { type: "h2", text: "Python: viene incluido" },
      {
        type: "code",
        lang: "python",
        code: `import sqlite3

con = sqlite3.connect("tareas.db")
con.row_factory = sqlite3.Row          # filas accesibles por nombre

with con:                              # COMMIT al salir, ROLLBACK si hay error
    con.execute(
        "INSERT INTO tareas (titulo, prioridad) VALUES (?, ?)",
        ("Revisar PR", 2),
    )

for fila in con.execute("SELECT id, titulo FROM tareas WHERE prioridad <= ?", (2,)):
    print(fila["id"], fila["titulo"])
con.close()`,
        caption: "El módulo sqlite3 es parte de la biblioteca estándar: no hay nada que instalar.",
      },
      {
        type: "p",
        text: "`connect` abre el archivo (o lo crea). Cada `?` es un hueco que el driver llena con los valores de la tupla, en orden. `row_factory = sqlite3.Row` te deja leer `fila[\"titulo\"]` en lugar de `fila[1]`. El bloque `with con:` confirma los cambios al terminar, o los deshace si algo falla; ojo, no cierra la conexión.",
      },
      {
        type: "term",
        term: "Parámetro",
        definition: "un hueco en la consulta, como `?` o `:nombre`, que el driver llena con un valor. El valor viaja aparte del texto SQL, así que nunca se interpreta como código.",
      },
      {
        type: "check",
        question: "Un compañero escribe `con.execute(f\"SELECT * FROM tareas WHERE titulo = '{titulo}'\")` con el texto que puso el usuario. ¿Qué problema tiene?",
        options: [
          "Ninguno: las f-strings son la forma moderna de armar consultas y escapan las comillas solas.",
          "El usuario puede escribir algo como `' OR '1'='1` y cambiar la consulta: es inyección SQL. Hay que usar `?`.",
          "Solo es más lento que usar parámetros, porque SQLite tiene que volver a compilar la consulta cada vez que llega.",
        ],
        answer: 1,
        explanation: "Al pegar el texto dentro del SQL, lo que escribe el usuario pasa a ser parte del código. Con `?`, el valor viaja separado y SQLite lo trata siempre como dato. Lo verás a fondo en la lección de seguridad.",
      },
      { type: "h2", text: "Node.js: sentencias preparadas" },
      {
        type: "code",
        lang: "typescript",
        code: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("tareas.db");

const insertar = db.prepare("INSERT INTO tareas (titulo, prioridad) VALUES (?, ?)");
const buscar = db.prepare("SELECT id, titulo FROM tareas WHERE prioridad <= ?");

insertar.run("Revisar PR", 2);
console.log(buscar.all(2));   // [{ id: 1, titulo: "Revisar PR" }]
db.close();`,
        caption: "Las versiones actuales de Node.js traen SQLite integrado en el módulo node:sqlite.",
      },
      {
        type: "term",
        term: "Sentencia preparada",
        definition: "una consulta que SQLite analiza una vez y deja lista para ejecutar muchas veces con distintos valores, sin volver a analizar el SQL.",
      },
      {
        type: "p",
        text: "`prepare` analiza el SQL una sola vez. Después, `run` ejecuta sin devolver filas (para `INSERT`, `UPDATE`, `DELETE`), `get` devuelve la primera fila y `all` devuelve todas. Si vas a insertar mil filas, preparar una vez y ejecutar mil veces ahorra trabajo. El paquete `better-sqlite3`, muy usado desde hace años, tiene una API casi igual.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Las APIs de SQLite en Node.js son síncronas a propósito: una consulta típica tarda microsegundos y esperar una promesa costaría más que la consulta. Solo bloquearás tu servidor si haces consultas lentas, así que mídelas.",
      },
      {
        type: "try",
        prompt: "Tu app recibe del formulario `nombre` y `email` y debe guardarlos en `contactos(nombre, email)`. Escribe la línea de Python que lo hace de forma segura dentro de un `with con:`.",
        answer: "`con.execute(\"INSERT INTO contactos (nombre, email) VALUES (?, ?)\", (nombre, email))`. También puedes usar parámetros con nombre: `VALUES (:nombre, :email)` y pasar un diccionario `{\"nombre\": nombre, \"email\": email}`.",
      },
      {
        type: "check",
        question: "Tu script de Python inserta filas con `con.execute(...)` fuera de cualquier `with con:` y nunca llama a `con.commit()`. Al terminar, la tabla está vacía. ¿Por qué?",
        options: [
          "Porque SQLite borra las filas al cerrar el programa si la base no se abrió en modo de escritura.",
          "Porque el módulo `sqlite3` abrió una transacción y nadie la confirmó: sin `commit`, los cambios se descartan.",
          "Porque faltaba crear el archivo con `sqlite3` en la terminal antes de que Python pudiera escribir en él.",
        ],
        answer: 1,
        explanation: "Por defecto, el módulo `sqlite3` de Python abre una transacción antes de un `INSERT` y espera que la confirmes. `with con:` o `con.commit()` lo hacen. Es la sorpresa más común al empezar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Tu código ya habla con SQLite. Pero cada conexión nueva arranca con una configuración pensada para apps de hace veinte años, y algunas protecciones, como las claves foráneas, vienen apagadas. Eso lo arreglas con pragmas.",
      },
    ],
    keyTakeaways: [
      "Python trae `sqlite3` en la biblioteca estándar; Node.js trae `node:sqlite`, y `better-sqlite3` es la alternativa veterana.",
      "Usa siempre parámetros (`?` o `:nombre`) para los valores: nunca pegues texto del usuario en el SQL.",
      "Una sentencia preparada se analiza una vez y se ejecuta muchas veces.",
      "En Python, confirma con `with con:` o `con.commit()`, o los cambios se pierden.",
    ],
  },
  {
    slug: "sqlite-pragmas-y-claves-foraneas",
    title: "Pragmas y claves foráneas",
    summary: "Los PRAGMA configuran SQLite. Aprende cuáles se guardan en el archivo, cuáles valen solo por conexión y por qué activar foreign_keys.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 7,
    module: "Desde tu aplicación",
    objective: "distinguir pragmas persistentes de pragmas por conexión y activar las claves foráneas en cada conexión de tu app.",
    blocks: [
      {
        type: "p",
        text: "Tu tabla `pedidos` declara `cliente_id REFERENCES clientes(id)`. Borras un cliente y sus pedidos siguen ahí, apuntando a alguien que ya no existe. Un compañero lo prueba en la CLI, después de escribir `PRAGMA foreign_keys = ON;`, y ahí sí da error. ¿Por qué SQLite se comporta distinto en tu app y en su terminal?",
      },
      {
        type: "term",
        term: "PRAGMA",
        definition: "una sentencia especial de SQLite para leer o cambiar su configuración, como `PRAGMA foreign_keys = ON;`. No es SQL estándar: es propia de SQLite.",
      },
      {
        type: "term",
        term: "Clave foránea",
        definition: "una columna que apunta a la clave primaria de otra tabla, como `pedidos.cliente_id` → `clientes.id`, para que no queden referencias a filas inexistentes.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Algunos pragmas son como pintar las paredes de tu casa: quedan para siempre. Otros son como encender las luces: valen mientras estás ahí, y el próximo que entra tiene que encenderlas de nuevo. Cada conexión que abre tu app es alguien que entra a una casa con las luces apagadas.",
      },
      { type: "h2", text: "Persistentes o por conexión" },
      {
        type: "compare",
        caption: "Dónde vive cada configuración",
        columns: ["Se guarda en el archivo", "Vale solo para esta conexión"],
        rows: [
          { label: "Ejemplos", values: ["`journal_mode = WAL`, `user_version`, `page_size`", "`foreign_keys`, `busy_timeout`, `synchronous`, `cache_size`"] },
          { label: "Cuándo ejecutarlo", values: ["Una vez (repetirlo es barato)", "Cada vez que abres una conexión"] },
          { label: "Si lo olvidas", values: ["Sigue como lo dejaste", "Vuelve al valor por defecto"] },
        ],
      },
      {
        type: "p",
        text: "Ahí está la respuesta al misterio del inicio. Tu compañero activó las claves foráneas en su sesión de la CLI, pero tu app abre conexiones nuevas, y en cada una `foreign_keys` arranca apagado. `REFERENCES` y `ON DELETE CASCADE` (borrar en cadena las filas que apuntan a la borrada) se aceptan, pero no se aplican.",
      },
      {
        type: "check",
        question: "Ejecutas `PRAGMA foreign_keys = ON;` una vez en la CLI sobre `app.db`. Al día siguiente tu servidor abre `app.db`. ¿Están activas las claves foráneas en el servidor?",
        options: [
          "Sí, quedó guardado en el archivo y cualquier programa que abra `app.db` después lo hereda sin hacer nada.",
          "No: `foreign_keys` vale solo para la conexión que lo ejecutó; el servidor debe activarlo en cada conexión.",
          "Solo si reinicias la computadora, porque SQLite aplica los pragmas guardados recién al arrancar el sistema.",
        ],
        answer: 1,
        explanation: "`foreign_keys` es por conexión. Por eso va en el código que abre cada conexión, no en una configuración que se hace una vez.",
      },
      { type: "h2", text: "Una función para abrir la base" },
      {
        type: "code",
        lang: "python",
        code: `import sqlite3

def abrir(ruta: str) -> sqlite3.Connection:
    con = sqlite3.connect(ruta)
    con.execute("PRAGMA foreign_keys = ON")
    # Verificar: un pragma mal escrito se ignora sin error
    if con.execute("PRAGMA foreign_keys").fetchone()[0] != 1:
        raise RuntimeError("No se pudieron activar las claves foráneas")
    return con

con = abrir("tienda.db")
print(con.execute("PRAGMA foreign_key_check").fetchall())  # [] = sin violaciones`,
        caption: "Toda la app abre la base con esta función, así nadie olvida la configuración.",
      },
      {
        type: "p",
        text: "La idea es tener **un solo lugar** donde se abren conexiones. Esa función ejecuta los pragmas por conexión y los lee de vuelta. ¿Por qué leerlos? Porque si escribes `PRAGMA foreing_keys = ON` (con una letra cambiada), SQLite no da error: ignora en silencio los pragmas que no conoce.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`PRAGMA foreign_keys` no tiene efecto dentro de una transacción abierta. Ejecútalo justo al abrir la conexión, antes de cualquier `BEGIN`. Si activas las claves en una base con datos viejos, `PRAGMA foreign_key_check` lista las filas que ya las violan.",
      },
      {
        type: "try",
        prompt: "Con las claves foráneas activas, la tabla `pedidos` tiene `cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE`. ¿Qué pasa al borrar un cliente con tres pedidos? ¿Y si las claves estuvieran apagadas?",
        answer: "Con las claves activas, `ON DELETE CASCADE` borra también sus tres pedidos. Con las claves apagadas, el cliente se borra y los tres pedidos quedan huérfanos, con un `cliente_id` que no existe. Sin `CASCADE` y con las claves activas, el borrado fallaría mientras el cliente tenga pedidos.",
      },
      {
        type: "p",
        text: "Los pragmas también sirven para mirar adentro de la base. `PRAGMA table_info(pedidos)` lista las columnas con su tipo, y `PRAGMA index_list(pedidos)` sus índices. Muchos pueden usarse en consultas normales: `SELECT name FROM pragma_table_info('pedidos')`.",
      },
      {
        type: "check",
        question: "En el código de tu app ves `PRAGMA foreign_key = ON;` (sin la «s» final) y nunca hubo errores. ¿Qué concluyes?",
        options: [
          "Que funciona: SQLite acepta el nombre en singular como un alias de `foreign_keys`, igual que otros pragmas.",
          "Que probablemente las claves foráneas nunca estuvieron activas: SQLite ignora los pragmas desconocidos sin avisar.",
          "Que la base está corrupta, porque un pragma mal escrito debería haber dado un error al ejecutarse.",
        ],
        answer: 1,
        explanation: "Un pragma con nombre equivocado no hace nada y no da error. Por eso conviene leer el valor después de configurarlo, en la función de apertura o en un test de arranque.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Hay un pragma persistente que es solo tuyo: `user_version`. Con él vas a llevar la cuenta de qué cambios de esquema ya se aplicaron, que es la base de cualquier sistema de migraciones.",
      },
    ],
    keyTakeaways: [
      "Los PRAGMA leen o cambian la configuración de SQLite.",
      "Algunos se guardan en el archivo (`journal_mode`, `user_version`); la mayoría valen solo por conexión.",
      "`foreign_keys` viene apagado: actívalo en cada conexión, fuera de una transacción.",
      "Los pragmas desconocidos se ignoran sin error: léelos de vuelta para verificar.",
    ],
  },
  {
    slug: "sqlite-migraciones-con-user-version",
    title: "Migraciones con user_version y ALTER TABLE",
    summary: "Versiona tu esquema con PRAGMA user_version, aplica migraciones en orden y reconstruye una tabla cuando ALTER TABLE no alcanza.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 8,
    module: "Desde tu aplicación",
    objective: "versionar el esquema con `user_version` y aplicar un cambio que `ALTER TABLE` no soporta reconstruyendo la tabla.",
    blocks: [
      {
        type: "p",
        text: "Tu app ya está instalada en miles de teléfonos. En la versión nueva, la tabla `tareas` necesita una columna `hecha`. Algunos usuarios actualizan desde la versión anterior, otros desde una de hace un año y otros instalan por primera vez. ¿Cómo sabe cada base qué cambios le faltan?",
      },
      {
        type: "term",
        term: "Esquema",
        definition: "la estructura de la base: qué tablas hay, qué columnas tiene cada una, sus tipos, índices y restricciones.",
      },
      {
        type: "term",
        term: "Migración",
        definition: "un cambio de esquema escrito como código, por ejemplo «agregar la columna `hecha`», que se aplica una vez y en orden.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Las migraciones son como las actualizaciones de un sistema operativo: cada una tiene un número y se instalan en orden. Tu teléfono sabe en qué versión está y solo baja las que le faltan. `user_version` es ese número de versión, guardado dentro del archivo de la base.",
      },
      { type: "h2", text: "Un número que es solo tuyo" },
      {
        type: "p",
        text: "`PRAGMA user_version` es un entero guardado en la cabecera del archivo. SQLite no lo usa para nada: lo reserva para ti. Una base nueva empieza en 0. Cada migración que aplicas lo sube en uno.",
      },
      {
        type: "code",
        lang: "python",
        code: `MIGRACIONES = [
    "CREATE TABLE tareas (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL) STRICT",
    "ALTER TABLE tareas ADD COLUMN hecha INTEGER NOT NULL DEFAULT 0",
]
def migrar(con):
    version = con.execute("PRAGMA user_version").fetchone()[0]
    for numero, sql in enumerate(MIGRACIONES[version:], start=version + 1):
        con.execute("BEGIN IMMEDIATE")                   # cada migración, todo o nada
        try:
            con.execute(sql)
            con.execute(f"PRAGMA user_version = {numero}")
            con.execute("COMMIT")
        except Exception:
            con.execute("ROLLBACK")
            raise`,
        caption: "Una base en la versión 1 solo aplica la migración 2; una nueva, las dos.",
      },
      {
        type: "p",
        text: "La función lee la versión actual, salta las migraciones ya aplicadas y ejecuta las que faltan. Cada una va en su propia transacción junto con el cambio de versión: si falla, ni el cambio ni el número quedan a medias. La transacción se abre a mano porque, en Python, `with con:` no abre una para `CREATE` ni `ALTER`.",
      },
      {
        type: "callout",
        tone: "info",
        text: "Los pragmas no aceptan parámetros `?`, por eso el número de versión se escribe dentro del texto con una f-string. Es seguro solo porque ese número lo genera tu código; nunca hagas lo mismo con datos que vienen del usuario.",
      },
      {
        type: "check",
        question: "Un usuario tiene la base en `user_version = 2` y la app nueva trae cinco migraciones. ¿Cuáles se ejecutan?",
        options: ["Las cinco, desde el principio.", "Las migraciones 3, 4 y 5.", "Solo la 5, la más nueva."],
        answer: 1,
        explanation: "Las dos primeras ya están aplicadas. Se ejecutan las que faltan, en orden, y al final `user_version` queda en 5.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Nunca edites una migración que ya se publicó: hay bases que ya la aplicaron y no la volverán a correr. Si necesitas corregir algo, agrega una migración nueva al final de la lista.",
      },
      { type: "h2", text: "Lo que ALTER TABLE puede (y no puede) hacer" },
      {
        type: "list",
        items: [
          "**Puede:** renombrar una tabla, renombrar una columna, agregar una columna y quitar una columna (con límites: no si está indexada o es parte de una clave).",
          "**No puede:** cambiar el tipo de una columna, agregar un `CHECK` o un `NOT NULL` a una columna existente, ni cambiar la clave primaria.",
        ],
      },
      {
        type: "check",
        question: "Quieres que `pedidos.total_cts` rechace valores negativos con un `CHECK`, pero la tabla ya existe con datos. ¿Qué haces?",
        options: [
          "`ALTER TABLE pedidos ADD CHECK (total_cts >= 0)`, que agrega la restricción sin tocar los datos ni la tabla.",
          "Reconstruir la tabla: crear `pedidos_nueva` con el `CHECK`, copiar los datos, borrar la vieja y renombrar.",
          "Nada: SQLite aplica los `CHECK` nuevos automáticamente si los escribes en un comentario de la tabla.",
        ],
        answer: 1,
        explanation: "`ALTER TABLE` en SQLite no puede agregar restricciones a columnas existentes. La reconstrucción es el camino oficial, y como copia los datos, falla si alguna fila vieja no cumple la regla nueva: un aviso útil.",
      },
      {
        type: "p",
        text: "Para lo que no puede, la documentación oficial indica un procedimiento: crear la tabla nueva con la forma correcta, copiar los datos, borrar la vieja y renombrar la nueva. Todo en una transacción, con las claves foráneas apagadas mientras dura.",
      },
      {
        type: "code",
        lang: "sql",
        code: `PRAGMA foreign_keys = OFF;            -- fuera de la transacción
BEGIN;
CREATE TABLE pedidos_nueva (
  id         INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL REFERENCES clientes(id),
  total_cts  INTEGER NOT NULL CHECK (total_cts >= 0)   -- regla nueva
) STRICT;
INSERT INTO pedidos_nueva (id, cliente_id, total_cts)
  SELECT id, cliente_id, CAST(round(total * 100) AS INTEGER) FROM pedidos;
DROP TABLE pedidos;
ALTER TABLE pedidos_nueva RENAME TO pedidos;
-- recrear aquí los índices y triggers de la tabla vieja
PRAGMA foreign_key_check;             -- no debe devolver filas
COMMIT;
PRAGMA foreign_keys = ON;`,
        caption: "La reconstrucción: crear, copiar, borrar, renombrar y verificar.",
      },
      {
        type: "try",
        prompt: "En el código de arriba, ¿por qué se apagan las claves foráneas antes de empezar? Piensa qué pasaría con `DROP TABLE pedidos` si otra tabla, como `envios`, apunta a `pedidos`.",
        answer: "Con las claves activas, `DROP TABLE pedidos` podría fallar o borrar en cascada filas de `envios`. Apagándolas, la tabla se reemplaza sin tocar a nadie; al final, `PRAGMA foreign_key_check` confirma que todas las referencias siguen siendo válidas antes del `COMMIT`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las migraciones son críticas sobre todo en apps móviles, donde corren en millones de dispositivos que no controlas. En la próxima lección ves cómo se usa SQLite en Android, iOS, el navegador y el edge.",
      },
    ],
    keyTakeaways: [
      "`PRAGMA user_version` es un número tuyo, guardado en el archivo, ideal para versionar el esquema.",
      "Aplica las migraciones que faltan en orden, cada una en su transacción junto con el cambio de versión.",
      "Nunca edites una migración publicada: agrega una nueva.",
      "Lo que `ALTER TABLE` no soporta se hace reconstruyendo la tabla en una transacción.",
    ],
  },
  {
    slug: "sqlite-en-movil-navegador-y-edge",
    title: "SQLite en el móvil, el navegador y el edge",
    summary: "Cómo se usa SQLite en Android, iOS, Flutter y React Native, en el navegador con WebAssembly y en servicios edge como D1 y Turso.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 7,
    module: "Desde tu aplicación",
    objective: "elegir la biblioteca adecuada para usar SQLite en Android, iOS, Flutter, React Native, el navegador o el edge.",
    blocks: [
      {
        type: "p",
        text: "Tu equipo va a construir una app de delivery que debe mostrar el último pedido aunque el repartidor pierda la señal en un ascensor. La app existe para Android, para iOS y en versión web. En las tres, la respuesta pasa por SQLite, pero la forma de usarla cambia en cada plataforma.",
      },
      { type: "h2", text: "En el teléfono" },
      {
        type: "list",
        items: [
          "**Android:** el sistema trae SQLite y la biblioteca recomendada es **Room**, que revisa tus consultas al compilar y ayuda con las migraciones.",
          "**iOS y macOS:** SQLite viene en el sistema; Core Data y SwiftData la usan por debajo, y GRDB da acceso directo desde Swift.",
          "**Multiplataforma:** Flutter usa `sqflite` o `drift`; React Native, `expo-sqlite`; Kotlin Multiplatform, SQLDelight.",
        ],
      },
      {
        type: "code",
        lang: "kotlin",
        code: `@Entity
data class Pedido(@PrimaryKey val id: Long, val estado: String, val total: Long)

@Dao
interface PedidoDao {
    @Query("SELECT * FROM Pedido WHERE estado = :estado")
    suspend fun porEstado(estado: String): List<Pedido>

    @Insert
    suspend fun guardar(pedido: Pedido)
}`,
        caption: "Room en Android: escribes el SQL y Room genera el código que lo ejecuta.",
      },
      {
        type: "p",
        text: "Las palabras con `@` son anotaciones: etiquetas que le dan instrucciones a Room. `@Entity` convierte la clase en una tabla. `@Dao` agrupa las consultas: el SQL va en `@Query` y `:estado` es un parámetro. Room verifica ese SQL al compilar, así que un nombre de columna mal escrito falla en tu computadora y no en el teléfono del usuario.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "La versión de SQLite que trae el sistema depende del dispositivo. Un teléfono viejo puede no tener funciones recientes, como las tablas `STRICT`. Si las necesitas, algunas bibliotecas permiten incluir tu propia copia de SQLite en la app.",
      },
      {
        type: "check",
        question: "Lanzas la versión 3 de tu app de Android, que agrega una columna. Hay usuarios en la versión 1 y en la 2. ¿Qué debes probar antes de publicar?",
        options: [
          "Solo una instalación limpia de la versión 3, porque es la que van a descargar los usuarios.",
          "Las migraciones desde la versión 1 y desde la 2, además de la instalación limpia.",
          "Nada: Android migra las bases solo cuando detecta que cambió la versión de la app.",
        ],
        answer: 1,
        explanation: "Cada teléfono llega con la base de la versión que tenía. Si la migración desde la 1 falla, esos usuarios pierden la app o sus datos, y no puedes entrar a su teléfono a arreglarlo.",
      },
      { type: "h2", text: "Local primero" },
      {
        type: "term",
        term: "Local-first",
        definition: "un diseño donde la app lee y escribe primero en su base local, funciona sin conexión y sincroniza con el servidor en segundo plano cuando hay red.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Local-first es como anotar en tu libreta durante una reunión y después pasar las notas a la computadora de la oficina. Nunca te detienes a esperar; la sincronización llega después. La parte difícil es la misma que en la vida real: qué hacer si dos personas cambiaron la misma nota.",
      },
      { type: "h2", text: "En el navegador y en el edge" },
      {
        type: "term",
        term: "WebAssembly",
        definition: "un formato que permite ejecutar en el navegador programas escritos en lenguajes como C, a velocidad cercana a la nativa. SQLite, escrito en C, se compila a WebAssembly.",
      },
      {
        type: "p",
        text: "La versión oficial de SQLite para WebAssembly puede guardar la base en el navegador de forma persistente usando OPFS, un espacio de archivos privado para cada sitio, desde un Web Worker (código que corre en segundo plano, sin trabar la página). Así una web puede tener una base local que sobrevive al cerrar la pestaña.",
      },
      {
        type: "term",
        term: "Edge",
        definition: "servidores repartidos por muchas ciudades del mundo que ejecutan tu código cerca de cada usuario, en lugar de en un solo centro de datos.",
      },
      {
        type: "p",
        text: "En el edge hay servicios gestionados construidos sobre SQLite: Cloudflare D1 y los Durable Objects con almacenamiento SQLite, o Turso, basado en libSQL, una variante compatible de SQLite. Copian la base cerca de los usuarios para que leer sea rápido, pero las escrituras siguen yendo a un único lugar principal.",
      },
      {
        type: "check",
        question: "Usas un servicio edge basado en SQLite con copias de la base en diez ciudades. Un usuario de Lima guarda un comentario. ¿Qué pasa con esa escritura?",
        options: [
          "Se guarda solo en la copia de Lima y las demás nunca se enteran de ese comentario.",
          "Viaja al lugar principal de escritura y desde ahí se copia a las demás ciudades.",
          "Se guarda a la vez en las diez copias, cada una con su propio escritor.",
        ],
        answer: 1,
        explanation: "Leer de la copia cercana es rápido, pero escribir sigue la regla de SQLite: un único escritor. Por eso, en estos servicios, una escritura puede tardar más que una lectura y verse en otras ciudades con un pequeño retraso.",
      },
      {
        type: "try",
        prompt: "Para la app de delivery, elige una opción para cada plataforma: Android nativa en Kotlin, iOS nativa en Swift y una versión web que debe mostrar el último pedido sin conexión.",
        answer: "Android: Room. iOS: SwiftData o GRDB. Web: SQLite en WebAssembly con OPFS (o una biblioteca que la use por debajo). Si la app fuera de un solo código para ambos teléfonos, `expo-sqlite` en React Native o `drift` en Flutter. En todas, el patrón local-first: leer de la base local y sincronizar en segundo plano.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "En todas estas plataformas, tarde o temprano dos operaciones quieren cambiar datos a la vez, o una se corta a la mitad. Para eso están las transacciones, el corazón del próximo módulo.",
      },
    ],
    keyTakeaways: [
      "Android usa Room; iOS, Core Data, SwiftData o GRDB; Flutter y React Native tienen sus propias bibliotecas.",
      "La versión de SQLite del sistema varía por dispositivo: prueba las migraciones desde cada versión publicada.",
      "Local-first: leer y escribir en la base local y sincronizar en segundo plano.",
      "SQLite corre en el navegador con WebAssembly y OPFS, y en el edge con D1 o Turso, con un único lugar para escribir.",
    ],
  },
  {
    slug: "sqlite-transacciones-y-autocommit",
    title: "Transacciones: todo o nada",
    summary: "Agrupa cambios en una transacción para que se apliquen completos o no se apliquen, y para que mil inserciones tarden casi lo que una.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 7,
    module: "Transacciones y concurrencia",
    objective: "agrupar escrituras en una transacción para que sean atómicas y mucho más rápidas, y deshacer parte con `SAVEPOINT`.",
    blocks: [
      {
        type: "p",
        text: "Tu billetera virtual pasa 500 pesos de Ana a Beto: resta a Ana y suma a Beto. Si la app se cierra justo entre las dos operaciones, Ana perdió dinero y Beto no la recibió. Además, tu script de importación de 10.000 filas tarda minutos. Los dos problemas tienen la misma solución.",
      },
      {
        type: "term",
        term: "Transacción",
        definition: "un grupo de cambios que la base aplica como uno solo: o se guardan todos (`COMMIT`) o no se guarda ninguno (`ROLLBACK`).",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una transacción es como el carrito de un supermercado online: agregas productos, quitas otros, y nada se cobra hasta que confirmas la compra. Si cierras la página antes, no se cobra nada. No existe la compra «a medias».",
      },
      { type: "h2", text: "Todo o nada" },
      {
        type: "code",
        lang: "sql",
        code: `BEGIN;
UPDATE cuentas SET saldo_cts = saldo_cts - 50000 WHERE id = 1;  -- Ana
UPDATE cuentas SET saldo_cts = saldo_cts + 50000 WHERE id = 2;  -- Beto
COMMIT;

-- Si algo sale mal antes del COMMIT:
-- ROLLBACK;   deshace los dos UPDATE`,
        caption: "Entre BEGIN y COMMIT, los cambios son invisibles para los demás y se pueden deshacer.",
      },
      {
        type: "p",
        text: "`BEGIN` abre la transacción. Los cambios que siguen quedan en espera. `COMMIT` los guarda todos juntos; `ROLLBACK` los descarta. Si se corta la luz antes del `COMMIT`, al reabrir la base SQLite deshace lo pendiente: los saldos quedan como estaban.",
      },
      {
        type: "check",
        question: "Dentro de una transacción, el primer `UPDATE` resta a Ana y el segundo falla porque la cuenta de Beto no existe. Tu código hace `ROLLBACK`. ¿Cómo queda el saldo de Ana?",
        options: ["Con 500 pesos menos, porque el primer `UPDATE` ya se había aplicado.", "Igual que antes: el `ROLLBACK` deshizo también el primer `UPDATE`.", "En cero, porque el `ROLLBACK` deja las cuentas afectadas sin saldo."],
        answer: 1,
        explanation: "El `ROLLBACK` descarta todo lo hecho desde el `BEGIN`. Esa es la garantía de atomicidad: no quedan cambios a medias.",
      },
      { type: "h2", text: "Por qué agrupar es tan rápido" },
      {
        type: "term",
        term: "Autocommit",
        definition: "el modo por defecto de SQLite: si no abres una transacción, cada sentencia es una transacción propia que se confirma sola.",
      },
      {
        type: "term",
        term: "fsync",
        definition: "la orden que obliga al sistema operativo a escribir de verdad en el disco, en lugar de dejarlo en memoria. Es lo que garantiza que un dato confirmado sobrevive a un corte de luz, y es lento.",
      },
      {
        type: "p",
        text: "En autocommit, cada `INSERT` suelto termina con un `fsync`, y el disco solo puede hacer una cantidad limitada por segundo. Si metes 10.000 inserciones en una sola transacción, hay un solo `fsync` al final. La diferencia puede ser de cientos de veces.",
      },
      {
        type: "code",
        lang: "python",
        code: `filas = [("click", '{"x": 1}'), ("click", '{"x": 2}')]   # imagina 10.000

with con:   # una sola transacción para todo el lote
    con.executemany("INSERT INTO eventos (tipo, datos) VALUES (?, ?)", filas)`,
        caption: "executemany ejecuta la misma sentencia preparada con cada fila de la lista.",
      },
      {
        type: "try",
        prompt: "Un script importa un CSV de 50.000 ventas con un `INSERT` por fila, sin transacción, y tarda varios minutos. Sin cambiar de computadora, ¿qué cambio harías primero?",
        answer: "Envolver todas las inserciones en una transacción (en Python, un `with con:` con `executemany`). Así hay un único `fsync` al final en lugar de 50.000. Si el lote es enorme, puedes confirmar cada 10.000 filas para no tener una transacción gigante.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "`SAVEPOINT` crea un punto intermedio dentro de una transacción: `SAVEPOINT paso;` ... `ROLLBACK TO paso;` deshace solo lo hecho desde ese punto, sin cancelar todo. Muchos ORM lo usan para transacciones anidadas.",
      },
      {
        type: "check",
        question: "¿Cuál de estas operaciones NO necesita una transacción explícita para ser correcta?",
        options: [
          "Pasar dinero entre dos cuentas.",
          "Insertar un único comentario con un solo `INSERT`.",
          "Crear un pedido y descontar el stock de cada producto.",
        ],
        answer: 1,
        explanation: "Una sola sentencia ya es atómica en autocommit. Las otras dos tienen varios pasos que deben ocurrir juntos: si uno falla, los demás tienen que deshacerse.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Para cumplir el «todo o nada», SQLite lleva un registro de los cambios. Cómo lo lleva decide si alguien puede leer mientras otro escribe. En la próxima lección conoces el modo WAL, la configuración más importante de SQLite.",
      },
    ],
    keyTakeaways: [
      "Una transacción aplica varios cambios como uno solo: `COMMIT` guarda todo, `ROLLBACK` descarta todo.",
      "En autocommit cada sentencia es su propia transacción, con su propio `fsync` lento.",
      "Agrupar muchas escrituras en una transacción las hace cientos de veces más rápidas.",
      "`SAVEPOINT` permite deshacer solo una parte dentro de una transacción.",
    ],
  },
  {
    slug: "sqlite-modo-wal",
    title: "El modo WAL",
    summary: "Con WAL, SQLite escribe los cambios en un archivo aparte y deja leer mientras alguien escribe. Actívalo bien y vigila sus checkpoints.",
    skillId: "sqlite",
    level: "intermedio",
    minutes: 8,
    module: "Transacciones y concurrencia",
    objective: "explicar cómo WAL deja leer y escribir a la vez, activarlo con el `synchronous` adecuado y vigilar sus checkpoints.",
    blocks: [
      {
        type: "p",
        text: "Tu web con SQLite funciona bien hasta que un proceso nocturno empieza a cargar datos. Mientras escribe, las páginas de la web se quedan esperando o devuelven errores de base ocupada. Nadie está escribiendo en las mismas filas. ¿Por qué una escritura bloquea a quienes solo quieren leer?",
      },
      {
        type: "term",
        term: "Journal",
        definition: "el archivo auxiliar donde SQLite anota lo necesario para deshacer o completar una transacción si algo falla a mitad de camino.",
      },
      { type: "h2", text: "El modo clásico: copiar antes de cambiar" },
      {
        type: "p",
        text: "Por defecto, antes de modificar una parte del archivo, SQLite copia la versión original en un archivo `-journal`. Si la transacción falla, la restaura. El problema: mientras escribe en el archivo principal, nadie puede leerlo, porque vería datos a medio cambiar. Y si hay lectores, el escritor tiene que esperar para confirmar.",
      },
      {
        type: "term",
        term: "WAL (Write-Ahead Log)",
        definition: "un modo en el que SQLite no toca el archivo principal al escribir: agrega los cambios al final de un archivo aparte, `-wal`, y más tarde los pasa al principal.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un diccionario impreso y una hoja de correcciones pegada al final. Quien lee usa el libro y las correcciones que ya estaban cuando empezó. Quien corrige solo agrega renglones a la hoja, sin tocar el libro. De vez en cuando, alguien pasa las correcciones al libro y tira la hoja: eso es el **checkpoint**.",
      },
      {
        type: "diagram",
        caption: "En WAL, los cambios se agregan al archivo -wal y el checkpoint los pasa después al archivo principal.",
        layout: "flow",
        nodes: [
          { label: "COMMIT", sub: "la transacción termina" },
          { label: "app.db-wal", sub: "se agregan los cambios", highlight: true },
          { label: "Checkpoint", sub: "cada tanto, automático" },
          { label: "app.db", sub: "archivo principal" },
        ],
      },
      { type: "h2", text: "Qué ganas con WAL" },
      {
        type: "list",
        items: [
          "**Leer y escribir a la vez:** los lectores no bloquean al escritor ni el escritor a los lectores.",
          "**Escrituras más rápidas:** agregar al final de un archivo es más rápido que copiar y reescribir.",
          "**Lo que no cambia:** sigue habiendo un solo escritor a la vez.",
        ],
      },
      {
        type: "code",
        lang: "sql",
        code: `PRAGMA journal_mode = WAL;     -- persistente: queda guardado en el archivo
PRAGMA synchronous = NORMAL;   -- por conexión: buen equilibrio en WAL

-- Forzar un checkpoint y vaciar el -wal (por ejemplo, antes de copiar)
PRAGMA wal_checkpoint(TRUNCATE);`,
        caption: "Activar WAL una vez alcanza; synchronous va en cada conexión.",
      },
      {
        type: "p",
        text: "`journal_mode = WAL` se guarda en el archivo, así que alcanza con activarlo una vez (repetirlo al abrir es barato y no hace daño). `synchronous` controla cuándo se hace `fsync`. Con `NORMAL` en WAL la base nunca se corrompe, pero un corte de luz puede perder las últimas transacciones confirmadas. Con `FULL`, cada `COMMIT` sobrevive al corte, a cambio de algo de velocidad.",
      },
      {
        type: "check",
        question: "Activas WAL en `app.db`. ¿Qué pasa mientras un proceso escribe un lote grande y diez usuarios cargan páginas que leen la base?",
        options: [
          "Los diez usuarios esperan hasta que termine el lote, porque la base queda bloqueada para leer.",
          "Los usuarios leen sin esperar: ven los datos confirmados antes de que empezara cada lectura.",
          "Los usuarios ven los cambios del lote a medio hacer, a medida que se van escribiendo en el WAL.",
        ],
        answer: 1,
        explanation: "En WAL, cada lector ve una foto consistente de lo confirmado hasta ese momento. No espera al escritor ni ve cambios sin confirmar.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "En WAL aparecen dos archivos junto a la base: `app.db-wal` y `app.db-shm`. No los borres mientras haya conexiones: el `-wal` puede tener transacciones confirmadas que todavía no están en `app.db`. WAL tampoco funciona en carpetas de red.",
      },
      { type: "h2", text: "El checkpoint que nunca termina" },
      {
        type: "p",
        text: "SQLite hace checkpoints automáticos cuando el `-wal` alcanza cierto tamaño. Pero solo puede pasar al archivo principal lo que ningún lector activo sigue usando. Si siempre hay una lectura abierta, como una consulta cuyos resultados el código nunca terminó de leer, el `-wal` crece sin parar y las lecturas se vuelven más lentas.",
      },
      {
        type: "try",
        prompt: "En producción ves que `app.db-wal` pesa varios gigabytes y sigue creciendo, aunque la base principal es chica. ¿Qué revisarías en el código?",
        answer: "Buscaría transacciones de lectura que nunca terminan: consultas cuyos resultados no se leen hasta el final ni se cierran, conexiones que quedan con una transacción abierta o lectores que se solapan sin pausa. Al cerrarlas, el checkpoint puede completarse y el archivo vuelve a reciclarse.",
      },
      {
        type: "check",
        question: "Tu app de inventario necesita que ningún movimiento confirmado se pierda nunca, aunque se corte la luz. ¿Qué configuración eliges?",
        options: [
          "`journal_mode = WAL` y `synchronous = OFF`, la más rápida.",
          "`journal_mode = WAL` y `synchronous = FULL`.",
          "`journal_mode = MEMORY`, para no escribir en disco.",
        ],
        answer: 1,
        explanation: "`FULL` hace `fsync` en cada `COMMIT`, así que lo confirmado sobrevive. `synchronous = OFF` y `journal_mode = MEMORY` pueden corromper la base ante un fallo: solo sirven para datos que puedes regenerar.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "WAL resolvió que lectores y escritor convivan. Queda la regla que no cambia: un solo escritor a la vez. En la próxima lección aprendes a diseñar tu app para que dos escrituras simultáneas no terminen en error.",
      },
    ],
    keyTakeaways: [
      "En modo clásico, escribir bloquea la lectura; en WAL, lectores y escritor trabajan a la vez.",
      "WAL agrega los cambios a `-wal` y el checkpoint los pasa después al archivo principal.",
      "`synchronous = NORMAL` es seguro contra corrupción; `FULL` además no pierde ningún `COMMIT`.",
      "Lecturas que nunca terminan impiden el checkpoint y hacen crecer el `-wal` sin límite.",
    ],
  },
  {
    slug: "sqlite-un-escritor-a-la-vez",
    title: "Un escritor a la vez: SQLITE_BUSY y BEGIN IMMEDIATE",
    summary: "SQLite permite un solo escritor a la vez. Evita SQLITE_BUSY con busy_timeout, BEGIN IMMEDIATE y transacciones cortas.",
    skillId: "sqlite",
    level: "avanzado",
    minutes: 8,
    module: "Transacciones y concurrencia",
    objective: "diseñar las escrituras de una app concurrente para que no fallen con `SQLITE_BUSY`.",
    blocks: [
      {
        type: "p",
        text: "Tu API con SQLite recibe dos pedidos de compra en el mismo milisegundo. Uno se guarda; el otro falla con `database is locked`. En los logs aparece como `SQLITE_BUSY`. No hay un bug en tu SQL: dos escritores llegaron a la vez y SQLite solo atiende a uno.",
      },
      {
        type: "term",
        term: "SQLITE_BUSY",
        definition: "el error que devuelve SQLite cuando una conexión quiere escribir (o leer, en modo clásico) y otra tiene el bloqueo. Suele verse como «database is locked».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Escribir en SQLite es como usar un baño con una sola llave: muchos pueden esperar en el pasillo, pero solo uno entra. `busy_timeout` es la paciencia para esperar en el pasillo. Sin ella, quien encuentra la puerta cerrada se va enseguida con un error.",
      },
      { type: "h2", text: "Esperar en lugar de fallar" },
      {
        type: "term",
        term: "busy_timeout",
        definition: "un pragma por conexión que indica cuántos milisegundos reintentar si la base está ocupada antes de devolver `SQLITE_BUSY`.",
      },
      {
        type: "p",
        text: "Con `PRAGMA busy_timeout = 5000`, una conexión que encuentra la base ocupada reintenta hasta 5 segundos. Como una transacción de escritura bien hecha dura milisegundos, casi siempre consigue el turno. El módulo `sqlite3` de Python ya espera 5 segundos por defecto (el parámetro `timeout` de `connect`); en otros drivers tienes que configurarlo tú.",
      },
      { type: "h2", text: "DEFERRED o IMMEDIATE" },
      {
        type: "compare",
        caption: "Dos formas de empezar una transacción",
        columns: ["`BEGIN` (DEFERRED, por defecto)", "`BEGIN IMMEDIATE`"],
        rows: [
          { label: "Cuándo pide permiso para escribir", values: ["Solo en la primera escritura", "Al empezar"] },
          { label: "Si otro está escribiendo", values: ["Puede fallar a mitad de camino, sin esperar", "Espera según `busy_timeout` antes de hacer nada"] },
          { label: "Uso recomendado", values: ["Transacciones que solo leen", "Toda transacción que va a escribir"] },
        ],
      },
      {
        type: "p",
        text: "Con `BEGIN` normal, una transacción que primero lee y después escribe tiene que «subir» de lectora a escritora. Si otra conexión escribió en el medio, lo que leíste ya está viejo, y SQLite responde `SQLITE_BUSY` al instante: esperar no lo arreglaría. Con `BEGIN IMMEDIATE` pides el permiso de escritura al empezar, así esperas en la puerta y no a mitad del trabajo.",
      },
      {
        type: "code",
        lang: "python",
        code: `import sqlite3

con = sqlite3.connect("tienda.db", timeout=5.0, isolation_level=None)  # transacciones a mano

def comprar(producto_id: int, cantidad: int) -> None:
    con.execute("BEGIN IMMEDIATE")          # pide el permiso de escritura ya
    try:
        stock = con.execute("SELECT stock FROM productos WHERE id = ?", (producto_id,)).fetchone()[0]
        if stock < cantidad:
            raise ValueError("Sin stock")
        con.execute("UPDATE productos SET stock = stock - ? WHERE id = ?", (cantidad, producto_id))
        con.execute("COMMIT")
    except Exception:
        con.execute("ROLLBACK")
        raise`,
        caption: "isolation_level=None deja las transacciones en tus manos; la lectura y la escritura quedan protegidas juntas.",
      },
      {
        type: "check",
        question: "Imagina que `comprar` empezara con `BEGIN` normal en lugar de `BEGIN IMMEDIATE`. Bajo carga, a veces fallaría con `SQLITE_BUSY` aunque `busy_timeout` es de 5 segundos. ¿Por qué?",
        options: [
          "Porque 5 segundos es poco para la carga que tiene: hay que subir `busy_timeout` a un minuto y el error desaparece.",
          "Porque al pasar de leer a escribir, si otro escribió en el medio, SQLite falla al instante sin esperar el timeout.",
          "Porque SQLite no permite leer y escribir en la misma transacción, y `comprar` hace las dos cosas una tras otra.",
        ],
        answer: 1,
        explanation: "Es el caso clásico. Subir el timeout no sirve, porque el problema no es esperar, sino que la foto leída quedó vieja. Pedir el permiso de escritura al principio lo evita.",
      },
      { type: "h2", text: "Transacciones cortas, siempre" },
      {
        type: "list",
        items: [
          "**Nada lento con el permiso tomado:** ni llamadas HTTP, ni esperar al usuario, ni cálculos pesados dentro de la transacción.",
          "**Agrupa escrituras:** cien inserciones en una transacción cuestan casi lo mismo que una.",
          "**Un solo escritor en la app:** muchos sistemas usan varias conexiones para leer y una sola para escribir, con una cola en el código.",
        ],
      },
      {
        type: "try",
        prompt: "Este código abre una transacción, descuenta el stock, llama a la API del procesador de pagos (que tarda hasta 3 segundos) y confirma. ¿Qué problema tiene con SQLite y cómo lo reordenarías?",
        answer: "Mientras espera la API, la conexión tiene el permiso de escritura y nadie más puede escribir: los demás esperan o fallan. Mejor: cobrar primero fuera de la transacción (o reservar el stock en una transacción corta), y luego abrir otra transacción corta para registrar el pago y confirmar el descuento.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "`SQLITE_BUSY` en producción no es ruido para ignorar: es la señal de que dos escritores compitieron. Revisa en este orden: ¿falta `busy_timeout`?, ¿se escribe con `BEGIN` normal?, ¿hay transacciones largas?",
      },
      {
        type: "check",
        question: "Tu servidor tiene 8 hilos que atienden pedidos y todos escriben en SQLite. Los `SQLITE_BUSY` aparecen en los picos de tráfico. ¿Qué diseño los elimina de raíz?",
        options: [
          "Abrir una conexión nueva por cada escritura para repartir la carga entre muchas conexiones a la vez, sin hilos esperando.",
          "Una única conexión escritora que recibe las escrituras en una cola y las confirma en lotes cortos; los hilos solo leen.",
          "Cambiar `journal_mode` a `OFF` para que no haya bloqueos, ya que sin diario cada hilo puede escribir cuando quiera.",
        ],
        answer: 1,
        explanation: "Si solo una conexión escribe, nunca compite con otra por el permiso. Abrir más conexiones aumenta la competencia, y `journal_mode = OFF` pone en riesgo la base sin resolver la regla de un escritor a la vez.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tienes la configuración de conexión completa: WAL, `synchronous`, claves foráneas y `busy_timeout`. Practícala en el ejercicio. En el próximo módulo pasas a la velocidad de las consultas: índices y cómo saber si SQLite los usa.",
      },
    ],
    keyTakeaways: [
      "SQLite admite un solo escritor a la vez; los demás esperan o reciben `SQLITE_BUSY`.",
      "`busy_timeout` hace que una conexión espere su turno en lugar de fallar enseguida.",
      "Usa `BEGIN IMMEDIATE` en toda transacción que escribe, para no fallar al pasar de leer a escribir.",
      "Mantén las transacciones cortas: nada de esperas de red o de usuario con el permiso tomado.",
    ],
    practice: ["sqlite-pragmas-de-conexion"],
  },
];

export default lessons;
