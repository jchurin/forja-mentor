import type { Lesson } from "../../types";

/** TypeScript (formato guiado): lecciones 1–8. Plan: docs/curriculum/typescript.md */
const lessons: Lesson[] = [
  {
    slug: "typescript-que-es-y-por-que",
    title: "Qué es TypeScript y qué problema resuelve",
    summary: "Por qué tantos equipos escriben TypeScript en lugar de JavaScript: qué errores atrapa antes de ejecutar y qué cosas nunca va a revisar por ti.",
    skillId: "typescript",
    level: "principiante",
    minutes: 6,
    module: "Primeros pasos",
    objective: "explicar qué agrega TypeScript a JavaScript, qué errores detecta antes de ejecutar el código y cuáles no puede detectar.",
    blocks: [
      {
        type: "p",
        text: "Trabajas en una tienda online. Una función calcula el total de un pedido multiplicando precio por cantidad. Un día, otra parte del código le pasa el precio como texto, `\"1500\"`, en lugar del número `1500`. Nadie lo nota hasta que un cliente ve un total absurdo en la pantalla de pago.",
      },
      {
        type: "p",
        text: "JavaScript no se queja: intenta hacer algo con lo que recibe y sigue adelante. El error aparece recién cuando el programa corre, a veces en producción y a veces semanas después. ¿No sería mejor que tu editor te avisara mientras escribes?",
      },
      {
        type: "term",
        term: "TypeScript",
        definition: "JavaScript con una capa extra: anotas qué forma tienen tus datos (número, texto, objeto con tales campos) y una herramienta revisa que el código las respete antes de ejecutarlo.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piénsalo como el corrector de un procesador de textos. Subraya en rojo mientras escribes, antes de que alguien lea tu documento. Pero solo revisa la forma: no sabe si lo que dices es verdad. TypeScript revisa que los datos encajen, no que la lógica de tu negocio sea correcta.",
      },
      { type: "h2", text: "Cómo se ve en la práctica" },
      {
        type: "p",
        text: "Escribes JavaScript normal y, en algunos lugares, agregas dos puntos y un tipo. En el ejemplo, `precio: number` dice «este parámetro tiene que ser un número». Con eso alcanza para que el editor marque el error de la tienda.",
      },
      {
        type: "code",
        lang: "ts",
        code: `function total(precio: number, cantidad: number) {
  return precio * cantidad;
}

total(1500, 2);   // bien: 3000
total("1500", 2); // error: un string no es un number

const pedido = { cliente: "Ana", total: 3000 };
pedido.totl;      // error: 'totl' no existe (¿quisiste decir 'total'?)`,
        caption: "El editor subraya las dos líneas con error antes de ejecutar nada.",
      },
      {
        type: "term",
        term: "Tipo",
        definition: "la descripción de qué valores son válidos en un lugar del código: «un número», «un texto», «un objeto con nombre y email».",
      },
      {
        type: "compare",
        caption: "El mismo error, visto con y sin TypeScript",
        columns: ["JavaScript", "TypeScript"],
        rows: [
          { label: "Cuándo te enteras", values: ["Al ejecutar, a veces en producción", "Mientras escribes, en el editor"] },
          { label: "Propiedad mal escrita", values: ["Devuelve `undefined` en silencio", "Error con sugerencia del nombre correcto"] },
          { label: "Renombrar un campo", values: ["Buscas a mano dónde se usa", "El editor te muestra cada lugar afectado"] },
          { label: "Autocompletado", values: ["Aproximado", "Exacto: conoce cada campo"] },
        ],
      },
      {
        type: "check",
        question: "Tu compañera renombra el campo `email` a `correo` en el tipo de usuario de un proyecto TypeScript. ¿Qué pasa con los 40 archivos que usaban `usuario.email`?",
        options: [
          "Nada: el cambio solo se nota cuando un usuario entra a la app y la pantalla falla en producción.",
          "El chequeo de tipos marca cada uso viejo como error, así que se corrigen antes de publicar.",
          "TypeScript los renombra solo en los 40 archivos al compilar, sin que nadie tenga que revisarlos.",
        ],
        answer: 1,
        explanation: "TypeScript no cambia tu código por su cuenta, pero sí sabe dónde se usa cada campo. Por eso los cambios grandes dejan de dar miedo: los errores aparecen antes de publicar, no después.",
      },
      { type: "h2", text: "Los tipos desaparecen al ejecutar" },
      {
        type: "p",
        text: "Los navegadores y Node ejecutan JavaScript, no TypeScript. Antes de correr, una herramienta borra las anotaciones y queda JavaScript común. Los tipos existen solo mientras escribes y revisas el código.",
      },
      {
        type: "code",
        lang: "ts",
        code: `// Lo que escribes (TypeScript)
function saludar(nombre: string): string {
  return "Hola, " + nombre;
}

// Lo que se ejecuta (JavaScript): los tipos ya no están
function saludar(nombre) {
  return "Hola, " + nombre;
}`,
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico de principiante: creer que TypeScript revisa los datos que llegan de afuera. Si una API externa manda el precio como texto, TypeScript no puede saberlo, porque esos datos aparecen cuando el programa ya corre. Para eso hay que validar, y lo verás más adelante en la ruta.",
      },
      {
        type: "check",
        question: "Declaras que una API devuelve `{ precio: number }`. Un día la API cambia y empieza a mandar `{ precio: \"1500\" }`. ¿Qué hace TypeScript?",
        options: [
          "Lanza un error en tiempo de ejecución apenas llega la respuesta, porque compara el JSON con el tipo.",
          "Nada: al llegar la respuesta los tipos ya se borraron. El error aparece después, donde se use el precio.",
          "Convierte el texto `\"1500\"` en el número 1500 automáticamente, porque el tipo dice `number`.",
        ],
        answer: 1,
        explanation: "Los tipos se borran antes de ejecutar, así que no pueden revisar datos que llegan en vivo. TypeScript confía en lo que tú le dijiste. Por eso los datos externos se validan con código, algo que vas a aprender en el módulo de producción.",
      },
      {
        type: "try",
        prompt: "Piensa en un error que hayas tenido (o visto) en JavaScript: un `undefined is not a function`, un campo mal escrito, un número que era texto. ¿TypeScript lo habría detectado antes de ejecutar?",
        answer: "Si el error venía de tu propio código (un campo mal escrito, un argumento del tipo equivocado, una función que puede devolver `undefined`), casi seguro que sí. Si venía de datos externos (un formulario, una API, un archivo), no: esos solo se atrapan validando al recibirlos.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes qué hace TypeScript y dónde termina su ayuda. En la próxima lección vas a crear tu primer proyecto, ejecutar un archivo `.ts` y correr el chequeo de tipos.",
      },
    ],
    keyTakeaways: [
      "TypeScript es JavaScript con tipos: describes la forma de tus datos y una herramienta revisa que el código la respete.",
      "Detecta errores mientras escribes: campos mal escritos, argumentos equivocados, valores que pueden faltar.",
      "Los tipos se borran antes de ejecutar: lo que corre es JavaScript común.",
      "Los datos que llegan de afuera (APIs, formularios) no se revisan solos: hay que validarlos.",
    ],
  },
  {
    slug: "typescript-tu-primer-proyecto",
    title: "Tu primer proyecto: ejecutar y chequear",
    summary: "Instala TypeScript, crea un tsconfig, ejecuta un archivo .ts con Node y aprende la diferencia entre ejecutar el código y chequear sus tipos.",
    skillId: "typescript",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "crear un proyecto TypeScript, ejecutar un archivo `.ts` y correr el chequeo de tipos con `tsc --noEmit`.",
    blocks: [
      {
        type: "p",
        text: "Escribiste tu primer archivo `hola.ts` y quieres verlo funcionar. Surgen dos preguntas que confunden a casi todos al principio: ¿cómo lo ejecuto, si los navegadores y Node entienden JavaScript? Y ¿quién revisa los tipos, si al ejecutar se borran?",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en una imprenta y un corrector. La imprenta (Node, o la herramienta que arma tu app web) imprime el texto aunque tenga errores. El corrector (`tsc`) lee todo y te entrega la lista de problemas, pero no imprime nada. En un proyecto serio usas los dos: uno para correr y otro para revisar.",
      },
      { type: "h2", text: "Instalar y configurar" },
      {
        type: "p",
        text: "TypeScript se instala como dependencia de desarrollo de cada proyecto, así todo el equipo usa la misma versión. Después creas un archivo de configuración con `npx tsc --init`.",
      },
      {
        type: "code",
        lang: "bash",
        code: `mkdir mi-proyecto && cd mi-proyecto
npm init -y
npm install -D typescript @types/node
npx tsc --init     # crea tsconfig.json`,
      },
      {
        type: "term",
        term: "tsc",
        definition: "el compilador de TypeScript: el programa que lee tus archivos `.ts`, revisa los tipos y, si se lo pides, genera los archivos `.js`.",
      },
      {
        type: "term",
        term: "tsconfig.json",
        definition: "el archivo que le dice a `tsc` qué archivos revisar y con qué reglas. Cada proyecto tiene el suyo.",
      },
      {
        type: "p",
        text: "El paquete `@types/node` trae los tipos de Node, como `process` o `fs`, para que el editor los conozca. En la lección de configuración vas a ver cada opción del `tsconfig` con calma. Por ahora alcanza con saber que, desde TypeScript 7, el modo estricto viene activado por defecto.",
      },
      { type: "h2", text: "Ejecutar no es chequear" },
      {
        type: "p",
        text: "Las versiones actuales de Node ejecutan archivos `.ts` directamente: borran los tipos al vuelo y corren el resultado. Es rapidísimo, pero no revisa nada. Para revisar usas `tsc --noEmit`, que chequea todo el proyecto sin generar archivos.",
      },
      {
        type: "code",
        lang: "bash",
        code: `# hola.ts contiene: const edad: number = "treinta";

node hola.ts          # corre igual: Node solo borra los tipos
npx tsc --noEmit      # error TS2322: Type 'string' is not assignable to type 'number'`,
        caption: "Node ejecuta aunque haya errores de tipos; `tsc` es quien los encuentra.",
      },
      {
        type: "term",
        term: "Bundler",
        definition: "una herramienta, como Vite o esbuild, que junta los archivos de una app web en pocos archivos de JavaScript para el navegador. También borra los tipos, sin revisarlos.",
      },
      {
        type: "diagram",
        caption: "Dos caminos que salen del mismo archivo: uno ejecuta, el otro revisa. Ninguno reemplaza al otro.",
        layout: "flow",
        nodes: [
          { label: "hola.ts", sub: "tu código con tipos" },
          { label: "Node / bundler", sub: "borra tipos y ejecuta" },
          { label: "tsc --noEmit", sub: "revisa tipos, no ejecuta", highlight: true },
          { label: "Lista de errores", sub: "o «todo bien»" },
        ],
      },
      {
        type: "check",
        question: "Tu app arranca bien con `node app.ts` y la página carga. ¿Puedes asumir que no hay errores de tipos?",
        options: [
          "Sí: si hubiera errores de tipos, Node se negaría a ejecutar el archivo.",
          "No: Node solo borra los tipos. Hay que correr `tsc --noEmit` para saberlo.",
          "Sí, siempre que el editor no haya mostrado ningún error mientras escribías el código.",
        ],
        answer: 1,
        explanation: "Node, Vite, esbuild y compañía quitan los tipos sin revisarlos. El que revisa es `tsc` (o tu editor). Por eso los equipos corren `tsc --noEmit` antes de fusionar cambios.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Node solo entiende la parte de TypeScript que se puede borrar sin cambiar el código. Cosas como `enum` o `namespace` generan JavaScript propio y Node las rechaza. Por eso, en esta ruta vas a preferir alternativas que se borran limpio.",
      },
      { type: "h2", text: "Un script para el día a día" },
      {
        type: "p",
        text: "Para no recordar comandos, agrégalos a `package.json`. Así cualquier persona del equipo ejecuta `npm run check` y obtiene el mismo resultado que tú.",
      },
      {
        type: "code",
        lang: "json",
        code: `{
  "scripts": {
    "dev": "node --watch src/index.ts",
    "check": "tsc --noEmit"
  }
}`,
      },
      {
        type: "try",
        prompt: "Crea `hola.ts` con `const precio: number = \"100\";` y ejecuta `node hola.ts` y luego `npx tsc --noEmit`. ¿Qué pasa en cada caso? Después corrige el error y repite.",
        answer: "`node hola.ts` corre sin quejarse (y no muestra nada, porque no hay `console.log`). `tsc --noEmit` reporta que un string no se puede asignar a number. Al cambiar a `const precio: number = 100;`, `tsc` termina sin mensajes: en `tsc`, el silencio significa que no hay errores.",
      },
      {
        type: "check",
        question: "Quieres que nadie del equipo fusione código con errores de tipos. ¿Qué haces?",
        options: [
          "Pedir a cada persona que, antes de subir sus cambios, mire si el editor muestra algo en rojo.",
          "Ejecutar `tsc --noEmit` automáticamente antes de aceptar cada cambio y rechazarlo si falla.",
          "Usar solo `node archivo.ts` en el CI, porque al ejecutar ya revisa los tipos de todo el proyecto.",
        ],
        answer: 1,
        explanation: "Confiar en que cada persona mire su editor falla tarde o temprano. Un paso automático que corre `tsc --noEmit` es igual para todos y no se olvida. Lo vas a configurar en el módulo de producción.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya puedes ejecutar y chequear. En la próxima lección vas a conocer los tipos básicos y a descubrir que casi nunca hace falta escribirlos: TypeScript los deduce solo.",
      },
    ],
    keyTakeaways: [
      "TypeScript se instala por proyecto con `npm install -D typescript`.",
      "`tsconfig.json` define qué archivos se revisan y con qué reglas.",
      "Node y los bundlers ejecutan `.ts` borrando los tipos, sin revisarlos.",
      "`tsc --noEmit` es el que revisa: córrelo siempre antes de fusionar cambios.",
    ],
  },
  {
    slug: "typescript-tipos-basicos-e-inferencia",
    title: "Tipos básicos e inferencia",
    summary: "Los tipos que vas a usar todos los días (string, number, boolean, arrays, tuplas) y cómo TypeScript los deduce sin que tengas que escribirlos.",
    skillId: "typescript",
    level: "principiante",
    minutes: 7,
    module: "Primeros pasos",
    objective: "anotar los tipos básicos donde hacen falta y dejar que TypeScript deduzca el resto.",
    blocks: [
      {
        type: "p",
        text: "Al ver TypeScript por primera vez, mucha gente cree que hay que poner un tipo en cada variable. Escribe `let nombre: string = \"Ana\"` en todas partes y el código se llena de ruido. La buena noticia: casi nunca hace falta. TypeScript mira el valor y deduce el tipo solo.",
      },
      {
        type: "term",
        term: "Inferencia",
        definition: "la capacidad de TypeScript de deducir el tipo de algo mirando su valor. Si escribes `let edad = 30`, ya sabe que `edad` es un número.",
      },
      { type: "h2", text: "Los tipos de todos los días" },
      {
        type: "code",
        lang: "ts",
        code: `let nombre = "Ana";          // string (texto)
let edad = 30;               // number (enteros y decimales)
let activo = true;           // boolean (true o false)

const precios = [10, 25, 40];      // number[]: array de números
const etiquetas: string[] = [];    // vacío: aquí sí conviene anotar

const par: [string, number] = ["edad", 30]; // tupla: largo y orden fijos

nombre = 42; // error: number no es string`,
        caption: "Solo dos anotaciones: el array vacío y la tupla. El resto lo deduce TypeScript.",
      },
      {
        type: "p",
        text: "Los tres tipos básicos son `string` para texto, `number` para cualquier número y `boolean` para verdadero o falso. Un array se escribe con el tipo de sus elementos seguido de `[]`. Una vez que una variable tiene un tipo, no puedes guardarle otra cosa: por eso la última línea falla.",
      },
      {
        type: "term",
        term: "Tupla",
        definition: "un array de largo fijo donde cada posición tiene su propio tipo, como `[string, number]` para un par «nombre, valor».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La inferencia funciona como un mozo con buena memoria: si pides «lo mismo que ayer», no hace falta repetir el pedido completo. Pero el primer día, o si la mesa está vacía, tienes que decir qué quieres. Por eso el array vacío necesita anotación: no hay nada de dónde deducir.",
      },
      {
        type: "check",
        question: "¿En cuál de estas líneas conviene escribir el tipo a mano?",
        options: [
          "`const ciudad = \"Lima\";`, porque sin anotar el tipo podría cambiar a número.",
          "`const ids = [];` que después vas a llenar con números.",
          "`let total = 0;`, porque `let` no deduce el tipo y queda como `any`.",
        ],
        answer: 1,
        explanation: "En las otras dos, el valor inicial ya dice el tipo. Un array vacío no da pistas: escribe `const ids: number[] = [];` para que TypeScript sepa qué va a contener.",
      },
      { type: "h2", text: "Dónde sí anotar: las fronteras" },
      {
        type: "p",
        text: "La regla que usan los equipos es simple: anota en las **fronteras** y deja que la inferencia haga el resto. Una frontera es un lugar donde tu código se conecta con otro: los parámetros de una función, lo que devuelve una función que otros usan y las estructuras de datos compartidas.",
      },
      {
        type: "list",
        items: [
          "**Parámetros de funciones:** TypeScript no puede adivinar qué te van a pasar.",
          "**Variables que empiezan vacías:** arrays vacíos o variables sin valor inicial.",
          "**Lo que exportas a otros archivos:** el tipo funciona como contrato.",
        ],
      },
      {
        type: "p",
        text: "Dentro de una función, en cambio, las anotaciones extra solo agregan ruido. Si dudas qué tipo dedujo TypeScript, pasa el cursor sobre la variable en tu editor: te lo muestra. Ese hábito te enseña más que cualquier regla.",
      },
      { type: "h2", text: "let, const y los tipos literales" },
      {
        type: "p",
        text: "Hay un detalle que sorprende. Con `const`, TypeScript sabe que el valor nunca cambia y guarda el valor exacto como tipo. Con `let`, el valor puede cambiar, así que usa el tipo general.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const tema = "oscuro";   // tipo: "oscuro" (solo ese texto)
let otroTema = "oscuro";  // tipo: string (cualquier texto)

otroTema = "claro";       // bien
// tema = "claro";        // error: una const no se reasigna`,
      },
      {
        type: "term",
        term: "Tipo literal",
        definition: "un tipo que acepta un único valor exacto, como `\"oscuro\"` o `3`. Parece raro, pero es la base de muchas técnicas que verás pronto.",
      },
      {
        type: "try",
        prompt: "En tu editor, escribe `const moneda = \"ARS\";` y `let pais = \"Chile\";`. Pasa el cursor por encima de cada una. ¿Qué tipo muestra en cada caso y por qué son distintos?",
        answer: "`moneda` muestra `\"ARS\"` y `pais` muestra `string`. La constante no puede cambiar, así que su tipo es ese valor exacto. La variable con `let` puede recibir otro texto, así que TypeScript usa el tipo general `string`.",
      },
      {
        type: "check",
        question: "Escribes `let cantidad = 5;` y más abajo `cantidad = \"cinco\";`. ¿Qué pasa?",
        options: [
          "Nada: como no anotaste el tipo, `cantidad` acepta cualquier valor que le asignes después.",
          "Error: TypeScript dedujo `number` del valor inicial y no acepta un string.",
          "TypeScript cambia el tipo de `cantidad` a string desde esa línea en adelante.",
        ],
        answer: 1,
        explanation: "No escribir el tipo no significa «sin tipo». La inferencia fijó `number` en la primera línea, y desde ahí la variable solo acepta números.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya conoces los tipos básicos y sabes cuándo escribirlos. Las fronteras más importantes de tu código son las funciones: en la próxima lección vas a tipar sus parámetros y lo que devuelven.",
      },
    ],
    keyTakeaways: [
      "Los tipos básicos son `string`, `number` y `boolean`; los arrays se escriben `number[]` y las tuplas `[string, number]`.",
      "TypeScript deduce el tipo a partir del valor: no hace falta anotarlo todo.",
      "Anota en las fronteras: parámetros, arrays vacíos y lo que exportas.",
      "Con `const` el tipo es el valor exacto (tipo literal); con `let`, el tipo general.",
    ],
  },
  {
    slug: "typescript-funciones-tipadas",
    title: "Funciones con tipos",
    summary: "Tipa parámetros, valores por defecto y opcionales, lo que devuelve una función y los callbacks, sin anotar de más.",
    skillId: "typescript",
    level: "principiante",
    minutes: 8,
    module: "Primeros pasos",
    objective: "escribir funciones con parámetros obligatorios, opcionales y por defecto, y aprovechar que TypeScript deduce los tipos de los callbacks.",
    blocks: [
      {
        type: "p",
        text: "Escribiste una función `aplicarDescuento(precio, porcentaje)`. Tres meses después, alguien la llama con los argumentos al revés, otra persona olvida el segundo y una tercera le pasa `\"10%\"`. En JavaScript, las tres llamadas corren y dan resultados raros. Las funciones son el lugar donde más rinden los tipos.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "La firma de una función es como el enchufe de un electrodoméstico: dice qué forma tiene que tener lo que conectas. Si intentas enchufar algo que no encaja, te das cuenta antes de encenderlo, no cuando salta la térmica.",
      },
      {
        type: "term",
        term: "Firma",
        definition: "la parte de una función que dice qué recibe y qué devuelve: el nombre, los parámetros con sus tipos y el tipo de retorno.",
      },
      { type: "h2", text: "Parámetros y retorno" },
      {
        type: "code",
        lang: "ts",
        code: `function aplicarDescuento(precio: number, porcentaje = 10): number {
  return precio * (1 - porcentaje / 100);
}

function saludar(nombre: string, apodo?: string): string {
  return apodo ? \`Hola, \${apodo}\` : \`Hola, \${nombre}\`;
}

aplicarDescuento(1000);        // 900: usa el 10 por defecto
aplicarDescuento(1000, "10%"); // error: string no es number
saludar("Ana");                // bien: apodo es opcional`,
      },
      {
        type: "p",
        text: "Cada parámetro lleva su tipo después de los dos puntos. Si tiene un valor por defecto, como `porcentaje = 10`, TypeScript deduce el tipo de ese valor. El signo `?` en `apodo?` marca un parámetro opcional: dentro de la función vale `string` o `undefined`, y por eso se revisa antes de usarlo.",
      },
      {
        type: "p",
        text: "El `: number` después de los paréntesis es el tipo de retorno. TypeScript lo podría deducir, pero en funciones que otros archivos usan conviene escribirlo: si alguien cambia el cuerpo y sin querer devuelve otra cosa, el error aparece en la función y no en los 20 lugares que la llaman.",
      },
      {
        type: "check",
        question: "Declaras `function enviar(email: string, copia?: string)`. Dentro, escribes `copia.toLowerCase()`. ¿Qué dice TypeScript?",
        options: [
          "Nada: `copia` está declarado como `string`, así que siempre tiene los métodos de texto.",
          "Error: `copia` puede ser `undefined`, porque es opcional. Hay que revisarlo antes.",
          "Error: los parámetros opcionales no se pueden usar dentro de la función.",
        ],
        answer: 1,
        explanation: "Un parámetro opcional puede no llegar. TypeScript te obliga a contemplar ese caso, por ejemplo con `if (copia)` o con `copia?.toLowerCase()`. Es justo el tipo de error que en JavaScript explota en producción.",
      },
      { type: "h2", text: "Callbacks: el tipo viene del contexto" },
      {
        type: "p",
        text: "Cuando pasas una función a otra, como en `map` o `filter`, no necesitas anotar sus parámetros. TypeScript ya sabe que `precios.map` recibe una función que toma un `number`, y lo aplica solo.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const precios = [100, 250, 400];

const conIva = precios.map((p) => p * 1.21);    // p es number
const caros = precios.filter((p) => p > 200);    // number[]

// Un tipo para funciones: recibe dos números y devuelve uno
type Operacion = (a: number, b: number) => number;
const sumar: Operacion = (a, b) => a + b;        // a y b ya son number

function sumarTodo(...valores: number[]): number { // parámetros rest
  return valores.reduce((acc, v) => acc + v, 0);
}`,
      },
      {
        type: "term",
        term: "Tipado contextual",
        definition: "cuando TypeScript deduce el tipo de un parámetro por el lugar donde está la función, por ejemplo dentro de `map`.",
      },
      {
        type: "p",
        text: "El `type Operacion` describe la forma de una función, igual que describirías la de un objeto. Y `...valores: number[]` recibe cualquier cantidad de números como un array.",
      },
      { type: "h2", text: "Funciones que no devuelven nada" },
      {
        type: "p",
        text: "Una función que solo hace algo, como mostrar un mensaje, devuelve `void`: significa «no uses lo que devuelvo». Existe también `never`, para funciones que nunca terminan normalmente, por ejemplo porque siempre lanzan un error.",
      },
      {
        type: "code",
        lang: "ts",
        code: `function registrar(mensaje: string): void {
  console.log(\`[app] \${mensaje}\`);
}

function fallar(mensaje: string): never {
  throw new Error(mensaje);
}`,
      },
      {
        type: "try",
        prompt: "Escribe la firma (solo la primera línea) de una función `calcularEnvio` que recibe el peso en kilos, un código postal y, opcionalmente, si el envío es urgente; y devuelve el costo.",
        answer: "Una buena respuesta: `function calcularEnvio(pesoKg: number, codigoPostal: string, urgente = false): number`. El código postal va como `string` porque puede tener ceros a la izquierda o letras. Con `urgente = false` el parámetro es opcional y su tipo `boolean` se deduce del valor por defecto.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Error típico: anotar los parámetros de cada callback, como `precios.map((p: number) => ...)`. No está mal, pero es ruido. Peor aún es anotarlos con un tipo distinto del real: deja que el contexto los deduzca.",
      },
      {
        type: "check",
        question: "Tienes `const nombres = [\"ana\", \"luis\"]` y escribes `nombres.map((n) => n.toUpperCase())`. ¿Qué tipo tiene `n`?",
        options: [
          "`any`, porque no le anotaste el tipo al parámetro de la función flecha que pasas a `map`.",
          "`string`: TypeScript sabe que `nombres` es `string[]` y `map` pasa cada elemento.",
          "Ninguno: en las funciones flecha hay que anotar el parámetro, o da error de compilación.",
        ],
        answer: 1,
        explanation: "Es tipado contextual: el array es `string[]`, así que la función que recibe `map` recibe un `string`. Por eso el editor te autocompleta `toUpperCase`.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya tipaste funciones. Pero la mayoría de los datos de una app real son objetos: usuarios, pedidos, productos. En el próximo módulo vas a describir su forma con interfaces.",
      },
    ],
    keyTakeaways: [
      "Cada parámetro lleva su tipo; con `?` es opcional y con `= valor` tiene un valor por defecto.",
      "Anota el tipo de retorno en funciones que otros usan: los errores aparecen en un solo lugar.",
      "En callbacks como `map` o `filter`, el tipo de los parámetros se deduce del contexto.",
      "`void` significa «no uses lo que devuelvo»; `never`, que la función nunca termina normalmente.",
    ],
  },
  {
    slug: "typescript-objetos-e-interfaces",
    title: "Objetos e interfaces",
    summary: "Describe la forma de tus datos con interface y type: propiedades opcionales y de solo lectura, y por qué TypeScript compara objetos por su forma.",
    skillId: "typescript",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "describir los datos de una app con `interface` o `type`, usando propiedades opcionales y de solo lectura.",
    blocks: [
      {
        type: "p",
        text: "En una app de delivery, el objeto «pedido» viaja por todo el código: el carrito lo crea, el pago lo completa, la cocina lo lee. Si cada parte imagina una forma distinta («¿era `direccion` o `domicilio`?»), los errores aparecen en el peor momento. Necesitas una descripción única que todos respeten.",
      },
      {
        type: "term",
        term: "Interface",
        definition: "una descripción con nombre de la forma de un objeto: qué propiedades tiene y de qué tipo es cada una. No genera código; solo existe para revisar.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una interface es como el formulario de un trámite: dice qué casilleros hay y qué va en cada uno. No es el trámite en sí, sino la regla que permite revisar si un trámite está completo. Si falta un casillero obligatorio, se nota al instante.",
      },
      { type: "h2", text: "Describir un objeto" },
      {
        type: "code",
        lang: "ts",
        code: `interface Pedido {
  readonly id: string;     // no se puede cambiar después de crearlo
  cliente: string;
  total: number;
  notas?: string;          // opcional: puede no estar
}

const p: Pedido = { id: "A-17", cliente: "Rosa", total: 4500 };

p.total = 5000;   // bien
p.id = "B-1";     // error: id es de solo lectura
p.notas?.trim();  // notas puede ser undefined: se usa con ?.`,
      },
      {
        type: "p",
        text: "Cada línea de la interface es una propiedad con su tipo. Con `?` la propiedad es opcional, y al leerla obtienes el tipo o `undefined`. Con `readonly`, TypeScript no te deja reasignarla. Ojo: `readonly` es solo una regla del chequeo; al ejecutar, el objeto se puede modificar igual.",
      },
      {
        type: "check",
        question: "Agregas a la interface `Pedido` un campo obligatorio `direccion: string`. ¿Qué pasa con el código que crea pedidos sin dirección?",
        options: [
          "Sigue funcionando: los campos nuevos de una interface son opcionales hasta que los uses.",
          "TypeScript marca error en cada lugar donde se crea un `Pedido` sin `direccion`.",
          "TypeScript agrega `direccion: \"\"` automáticamente en cada objeto que crea un pedido.",
        ],
        answer: 1,
        explanation: "La interface es el contrato. Si ahora exige una dirección, cada objeto que se declare como `Pedido` sin ella deja de cumplirlo. Así encuentras todos los lugares que debes actualizar.",
      },
      { type: "h2", text: "Lo que importa es la forma" },
      {
        type: "p",
        text: "TypeScript compara objetos por su forma, no por su nombre. Si una función espera `{ nombre: string }`, cualquier objeto que tenga un `nombre` de tipo texto sirve, aunque tenga más propiedades y aunque nunca se haya declarado con esa interface.",
      },
      {
        type: "term",
        term: "Tipado estructural",
        definition: "la regla de TypeScript para decidir si dos tipos son compatibles: mira qué propiedades tienen, no cómo se llaman.",
      },
      {
        type: "code",
        lang: "ts",
        code: `interface Contacto { nombre: string; email?: string }
function enviar(c: Contacto) { /* ... */ }

const cliente = { nombre: "Rosa", email: "rosa@ejemplo.com", vip: true };
enviar(cliente); // bien: tiene la forma necesaria (vip sobra, no importa)

enviar({ nombre: "Rosa", emial: "rosa@ejemplo.com" });
// error: 'emial' no existe en Contacto. ¿Quisiste decir 'email'?`,
      },
      {
        type: "p",
        text: "Hay una excepción útil: cuando escribes el objeto directamente en la llamada, TypeScript sí avisa si sobra una propiedad. Lo hace porque casi siempre es un error de tipeo, como ese `emial`.",
      },
      { type: "h2", text: "interface o type" },
      {
        type: "p",
        text: "También puedes describir un objeto con `type`. Para objetos, los dos sirven casi igual. La diferencia es que `type` puede nombrar cualquier tipo (uniones, tuplas, funciones) y `interface` solo objetos.",
      },
      {
        type: "compare",
        caption: "Dos formas de nombrar tipos; lo importante es que el equipo sea consistente",
        columns: ["interface", "type"],
        rows: [
          { label: "Objetos", values: ["Sí", "Sí"] },
          { label: "Uniones, tuplas, funciones", values: ["No", "Sí"] },
          { label: "Extender otro tipo", values: ["`interface B extends A`", "`type B = A & { ... }`"] },
          { label: "Uso común", values: ["Formas de objetos", "Todo lo demás"] },
        ],
      },
      {
        type: "code",
        lang: "ts",
        code: `interface Entidad { readonly id: string; creadoEn: Date }

interface Usuario extends Entidad {   // Usuario tiene id, creadoEn y lo suyo
  email: string;
}

type Coordenada = [lat: number, lng: number]; // esto solo se puede con type
const stock: Record<string, number> = { cafe: 12, te: 4 }; // diccionario`,
      },
      {
        type: "try",
        prompt: "Escribe una interface `Producto` para una tienda: tiene un id que no cambia, un nombre, un precio, un stock y, opcionalmente, una lista de etiquetas.",
        answer: "Por ejemplo: `interface Producto { readonly id: string; nombre: string; precio: number; stock: number; etiquetas?: string[] }`. El id es `readonly` porque identifica al producto para siempre, y `etiquetas` lleva `?` porque no todos los productos las tienen.",
      },
      {
        type: "check",
        question: "Una función espera un `Contacto` (`{ nombre: string; email?: string }`). Le pasas una variable `empleado` con `nombre`, `email`, `legajo` y `sueldo`. ¿Compila?",
        options: [
          "No: `empleado` no fue declarado como `Contacto`, y TypeScript exige que el tipo tenga ese nombre.",
          "Sí: tiene todo lo que pide `Contacto`; que sobren propiedades en una variable no molesta.",
          "No: tiene propiedades de más, y una función nunca acepta objetos con campos extra.",
        ],
        answer: 1,
        explanation: "Con tipado estructural lo que importa es la forma. El aviso por propiedades de más solo aparece cuando escribes el objeto directamente en la llamada, para atrapar errores de tipeo.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Un pedido no tiene cualquier estado: está «pendiente», «pagado» o «enviado». En la próxima lección vas a limitar un valor a una lista exacta de opciones con uniones y tipos literales.",
      },
    ],
    keyTakeaways: [
      "Una `interface` describe la forma de un objeto y funciona como contrato entre partes del código.",
      "`?` marca propiedades opcionales y `readonly` impide reasignarlas (solo en el chequeo).",
      "TypeScript compara objetos por su forma: si tiene lo que se pide, sirve.",
      "Usa `interface` para objetos y `type` para uniones, tuplas y funciones; sé consistente.",
    ],
  },
  {
    slug: "typescript-uniones-y-literales",
    title: "Uniones y tipos literales",
    summary: "Limita un valor a una lista exacta de opciones con uniones y literales, deriva tipos desde datos con as const y deja atrás los strings mágicos.",
    skillId: "typescript",
    level: "principiante",
    minutes: 7,
    module: "Modelar datos",
    objective: "modelar valores que solo pueden tomar algunas opciones con uniones de literales y derivarlas de una lista con `as const`.",
    blocks: [
      {
        type: "p",
        text: "El estado de un pedido se guarda como texto: `\"pendiente\"`, `\"pagado\"`, `\"enviado\"`. Un día alguien escribe `\"pagada\"` en un `if` y la condición nunca se cumple. Nadie lo nota durante semanas. Si el tipo es `string`, TypeScript acepta cualquier texto, incluso los mal escritos.",
      },
      {
        type: "term",
        term: "Unión",
        definition: "un tipo que acepta uno de varios tipos posibles. Se escribe con la barra vertical: `string | number` significa «un texto o un número».",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Una unión de literales es como un menú desplegable en un formulario: solo puedes elegir entre las opciones de la lista. Un `string` es como un campo de texto libre, donde cualquiera puede escribir cualquier cosa, con errores incluidos.",
      },
      { type: "h2", text: "Uniones de literales" },
      {
        type: "code",
        lang: "ts",
        code: `type Estado = "pendiente" | "pagado" | "enviado";

function puedeCancelarse(estado: Estado): boolean {
  return estado === "pendiente";
}

puedeCancelarse("pagado");  // bien
puedeCancelarse("pagada");  // error: no está en la lista

let id: string | number = "A-17";
id = 17;                    // también vale: es una de las dos opciones`,
      },
      {
        type: "p",
        text: "Cada texto entre comillas es un tipo literal, y la barra los une en una lista cerrada. Ganas tres cosas: el editor autocompleta las opciones, los errores de tipeo no compilan y, si agregas un estado nuevo, puedes buscar dónde falta contemplarlo.",
      },
      {
        type: "check",
        question: "Tienes `type Talla = \"S\" | \"M\" | \"L\"`. ¿Cuál de estas llamadas a `function pedir(t: Talla)` da error?",
        options: ["`pedir(\"M\")`", "`pedir(\"m\")`", "`pedir(\"L\")`"],
        answer: 1,
        explanation: "Los literales son exactos, incluidas mayúsculas y minúsculas. `\"m\"` no está en la lista. Si los datos vienen de un usuario, conviértelos y valídalos antes de tratarlos como `Talla`.",
      },
      { type: "h2", text: "Usar una unión" },
      {
        type: "p",
        text: "Con una unión de tipos distintos, como `string | number`, solo puedes usar lo que tienen en común. No puedes llamar a `toUpperCase()`, porque los números no lo tienen. Primero tienes que averiguar cuál de los dos es: eso se llama narrowing, y es el tema de la próxima lección.",
      },
      { type: "h2", text: "Una sola fuente de verdad con as const" },
      {
        type: "p",
        text: "Muchas veces necesitas las opciones dos veces: como tipo, para revisar, y como lista, para mostrar un menú. Escribirlas dos veces es invitar a que se desincronicen. Con `as const` defines la lista una vez y sacas el tipo de ella.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const METODOS_PAGO = ["tarjeta", "transferencia", "efectivo"] as const;

type MetodoPago = (typeof METODOS_PAGO)[number];
// "tarjeta" | "transferencia" | "efectivo"

for (const m of METODOS_PAGO) console.log(m); // la lista sirve en runtime

const config = { moneda: "ARS", cuotas: 3 } as const;
// { readonly moneda: "ARS"; readonly cuotas: 3 }`,
        caption: "Agrega un método a la lista y el tipo se actualiza solo.",
      },
      {
        type: "p",
        text: "`as const` le dice a TypeScript: «estos valores no van a cambiar, guarda los literales exactos». Después, `typeof METODOS_PAGO` toma el tipo de la lista y `[number]` pide «el tipo de cualquiera de sus elementos». El resultado es la unión de los tres textos.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Quizás veas `enum` en código de otros proyectos. Funciona, pero genera JavaScript propio, no se borra limpio (Node no lo ejecuta directamente) y los `enum` numéricos aceptan cualquier número. Para código nuevo, prefiere uniones de literales u objetos con `as const`.",
      },
      {
        type: "try",
        prompt: "Tu app de turnos tiene estos días de atención: lunes, miércoles y viernes. Escribe la lista con `as const` y deriva de ella un tipo `DiaAtencion`.",
        answer: "`const DIAS = [\"lunes\", \"miercoles\", \"viernes\"] as const;` y `type DiaAtencion = (typeof DIAS)[number];`. Así puedes recorrer `DIAS` para mostrar botones y, a la vez, tipar parámetros con `DiaAtencion`.",
      },
      {
        type: "check",
        question: "Sin `as const`, ¿qué tipo tendría `const METODOS = [\"tarjeta\", \"efectivo\"]`?",
        options: [
          "`(\"tarjeta\" | \"efectivo\")[]`, porque TypeScript siempre usa los literales del array.",
          "`string[]`: como el array se puede modificar, TypeScript usa el tipo general.",
          "`[\"tarjeta\", \"efectivo\"]`, porque al usar `const` el array queda fijo.",
        ],
        answer: 1,
        explanation: "Aunque la variable sea `const`, el array se puede modificar (`push`, cambiar elementos). Por eso TypeScript generaliza a `string[]`. `as const` lo congela y conserva los literales.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Las uniones dicen qué puede ser un valor. Pero para usarlo necesitas saber qué es en este momento. En la próxima lección vas a ver cómo TypeScript sigue tus `if` para estrechar el tipo.",
      },
    ],
    keyTakeaways: [
      "Una unión `A | B` acepta uno de varios tipos; con literales, una lista cerrada de valores.",
      "Las uniones de literales reemplazan a los strings mágicos: autocompletado y cero errores de tipeo.",
      "Con `as const` defines la lista una vez y derivas el tipo con `(typeof LISTA)[number]`.",
      "En código nuevo, prefiere uniones de literales antes que `enum`.",
    ],
  },
  {
    slug: "typescript-narrowing",
    title: "Narrowing: TypeScript sigue tus if",
    summary: "Cómo TypeScript estrecha una unión según tus comprobaciones con typeof, in, instanceof y retornos tempranos, y cómo escribir tus propios type guards.",
    skillId: "typescript",
    level: "principiante",
    minutes: 8,
    module: "Modelar datos",
    objective: "usar comprobaciones como `typeof`, `in` y los retornos tempranos para trabajar con uniones y valores que pueden ser `null`.",
    blocks: [
      {
        type: "p",
        text: "Una función busca un usuario y devuelve `Usuario | undefined`, porque puede no encontrarlo. Escribes `usuario.nombre` y TypeScript se queja. Tiene razón: si el usuario no existe, ese código explota con el famoso «Cannot read properties of undefined». ¿Cómo le muestras que ya revisaste?",
      },
      {
        type: "term",
        term: "Narrowing (estrechamiento)",
        definition: "cuando TypeScript reduce un tipo amplio a uno más preciso dentro de un bloque, porque una comprobación tuya (un `if`, un `typeof`) descartó las otras opciones.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en un clasificador de correo. Llega un paquete que puede ser una carta o una caja. Si lo pesas y pesa menos de 50 gramos, de ahí en adelante sabes que es una carta. TypeScript hace lo mismo: después de cada comprobación, recuerda qué opciones quedaron.",
      },
      { type: "h2", text: "Las comprobaciones que entiende TypeScript" },
      {
        type: "code",
        lang: "ts",
        code: `function formatear(valor: string | number): string {
  if (typeof valor === "string") {
    return valor.toUpperCase();   // aquí valor es string
  }
  return valor.toFixed(2);        // aquí solo puede ser number
}

function saludar(usuario: { nombre: string } | undefined): string {
  if (!usuario) return "Hola, visitante"; // retorno temprano
  return \`Hola, \${usuario.nombre}\`;        // aquí usuario existe
}`,
      },
      {
        type: "p",
        text: "En la primera función, `typeof valor === \"string\"` deja solo `string` dentro del `if`. Como ese bloque termina con `return`, debajo TypeScript sabe que queda `number`. En la segunda, el retorno temprano descarta `undefined` para el resto de la función.",
      },
      {
        type: "list",
        items: [
          "`typeof x === \"string\"` para tipos básicos: string, number, boolean.",
          "`x instanceof Date` para objetos creados con una clase.",
          "`\"email\" in x` para saber si un objeto tiene cierta propiedad.",
          "`x === null`, `x !== undefined` o `if (x)` para descartar valores ausentes.",
        ],
      },
      {
        type: "diagram",
        caption: "Cada comprobación va descartando opciones; en la última rama ya no queda duda.",
        layout: "flow",
        nodes: [
          { label: "string | number | undefined", sub: "lo que entra" },
          { label: "if (x === undefined) return", sub: "descarta undefined" },
          { label: "string | number", sub: "lo que queda" },
          { label: "typeof x === \"string\"", sub: "separa los dos" },
          { label: "string / number", sub: "cada rama sabe qué tiene", highlight: true },
        ],
      },
      {
        type: "check",
        question: "Tienes `function precio(p: number | null)`. ¿Qué código compila sin errores?",
        options: [
          "`return p.toFixed(2);`, porque `null` ya se descarta al recibir el parámetro.",
          "`if (p === null) return \"Consultar\"; return p.toFixed(2);`",
          "`if (typeof p === \"object\") return p.toFixed(2); return \"Consultar\";`",
        ],
        answer: 1,
        explanation: "Después del retorno temprano, `p` solo puede ser `number`. La primera opción falla porque `p` puede ser `null`. La tercera es una trampa clásica: `typeof null` es `\"object\"`, así que esa rama tiene justo el `null`.",
      },
      { type: "h2", text: "Valores que pueden faltar" },
      {
        type: "p",
        text: "En modo estricto, `null` y `undefined` no entran en ningún tipo salvo que lo digas. Por eso `Usuario | undefined` es tan común: obliga a decidir qué pasa si falta. Además de los `if`, tienes dos operadores muy cómodos.",
      },
      {
        type: "code",
        lang: "ts",
        code: `const ciudad = usuario?.direccion?.ciudad;   // undefined si falta algo
const envio = pedido.costoEnvio ?? 0;          // 0 solo si es null o undefined

const ids = ["a1", undefined, "c3"];
const validos = ids.filter((id) => id !== undefined); // string[]`,
      },
      {
        type: "p",
        text: "`?.` corta la cadena y devuelve `undefined` si algo en el camino falta. `??` da un valor de respaldo solo cuando hay `null` o `undefined`, a diferencia de `||`, que también reemplaza el `0` y el texto vacío. Y TypeScript entiende el `filter` de la última línea: el resultado ya no incluye `undefined`.",
      },
      { type: "h2", text: "Tus propios type guards" },
      {
        type: "p",
        text: "Si una comprobación es compleja o se repite, puedes ponerla en una función. Para que TypeScript la entienda, el retorno se declara como `valor is Tipo`.",
      },
      {
        type: "code",
        lang: "ts",
        code: `interface Gato { tipo: "gato"; maullar(): string }
interface Perro { tipo: "perro"; ladrar(): string }

function esGato(animal: Gato | Perro): animal is Gato {
  return animal.tipo === "gato";
}

function hablar(a: Gato | Perro): string {
  return esGato(a) ? a.maullar() : a.ladrar();
}`,
      },
      {
        type: "term",
        term: "Type guard",
        definition: "una función que devuelve `true` o `false` y le enseña a TypeScript qué tipo tiene un valor cuando devuelve `true`.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Un type guard es una promesa que TypeScript cree sin revisar. Si su lógica está mal (por ejemplo, devuelve `true` para perros), el compilador te dejará llamar a `maullar()` en un perro y el error aparecerá al ejecutar. Mantén los type guards cortos y con tests.",
      },
      {
        type: "try",
        prompt: "Una función recibe `fecha: Date | string`. Si es texto, hay que convertirla con `new Date(fecha)`. Escribe el cuerpo para que siempre devuelva un `Date`.",
        answer: "`return fecha instanceof Date ? fecha : new Date(fecha);`. Con `instanceof Date`, la primera rama sabe que es un `Date`; en la otra solo queda `string`. También vale `typeof fecha === \"string\" ? new Date(fecha) : fecha`.",
      },
      {
        type: "check",
        question: "Un formulario guarda la cantidad de hijos como `number | undefined`. Quieres mostrar 0 si no la cargaron. ¿Qué escribes?",
        options: [
          "`hijos || 0`, que hace lo mismo que `??` y además cubre el caso en que viene un 0.",
          "`hijos ?? 0`: solo reemplaza `undefined` o `null`, y un 0 real queda como 0.",
          "`hijos!`, para decirle a TypeScript que siempre existe y que muestre 0 si no está.",
        ],
        answer: 1,
        explanation: "Aquí `||` daría el mismo resultado de casualidad, pero si el respaldo fuera otro número, reemplazaría un 0 real. `??` es la herramienta precisa. Y `!` no hace ninguna comprobación: solo calla a TypeScript.",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya sabes estrechar uniones. En la próxima lección vas a combinar uniones y objetos en uno de los patrones más útiles de TypeScript: las uniones discriminadas.",
      },
    ],
    keyTakeaways: [
      "TypeScript sigue tus comprobaciones y estrecha el tipo dentro de cada rama.",
      "Las herramientas básicas: `typeof`, `instanceof`, `in`, comparaciones y retornos tempranos.",
      "Usa `?.` para leer valores que pueden faltar y `??` para dar un respaldo.",
      "Un type guard (`x is Tipo`) es una promesa sin revisar: mantenlo simple y probado.",
    ],
  },
  {
    slug: "typescript-uniones-discriminadas",
    title: "Uniones discriminadas",
    summary: "Modela estados que tienen datos distintos con una unión discriminada y haz que el compilador te avise cuando olvidas un caso.",
    skillId: "typescript",
    level: "intermedio",
    minutes: 8,
    module: "Modelar datos",
    objective: "modelar los estados de una pantalla o un proceso con una unión discriminada y comprobar con `never` que tratas todos los casos.",
    blocks: [
      {
        type: "p",
        text: "Una pantalla carga productos desde una API. El primer intento suele ser un objeto con `cargando: boolean`, `error?: string` y `datos?: Producto[]`. Funciona hasta que aparece un bug: `cargando` es `true` y también hay un `error`. ¿Qué muestra la pantalla? Ese estado no debería poder existir, pero el tipo lo permite.",
      },
      {
        type: "term",
        term: "Unión discriminada",
        definition: "una unión de objetos donde todos comparten una propiedad con un valor literal distinto (el «discriminante»), que indica cuál de las variantes es.",
      },
      {
        type: "callout",
        tone: "analogy",
        text: "Piensa en los sobres de colores de una oficina: rojo para facturas, azul para reclamos, verde para pedidos. Antes de abrirlo, el color ya te dice qué papeles hay adentro. El discriminante es ese color: miras una sola propiedad y sabes qué otras existen.",
      },
      { type: "h2", text: "Un tipo por cada estado real" },
      {
        type: "code",
        lang: "ts",
        code: `type Carga =
  | { estado: "cargando" }
  | { estado: "exito"; productos: string[] }
  | { estado: "error"; mensaje: string };

function mostrar(c: Carga): string {
  switch (c.estado) {
    case "cargando": return "Cargando...";
    case "exito":    return c.productos.join(", "); // aquí existe productos
    case "error":    return \`Ups: \${c.mensaje}\`;    // aquí existe mensaje
  }
}`,
      },
      {
        type: "p",
        text: "Cada variante tiene `estado` con un literal distinto, y solo los datos que le corresponden. En el `switch`, TypeScript estrecha según el caso: dentro de `\"exito\"` sabe que hay `productos` y no hay `mensaje`. Ya no se puede construir un objeto «cargando y con error a la vez».",
      },
      {
        type: "compare",
        caption: "El mismo dato, modelado de dos formas",
        columns: ["Banderas sueltas", "Unión discriminada"],
        rows: [
          { label: "Tipo", values: ["`{ cargando: boolean; error?: string; datos?: T }`", "Una variante por estado"] },
          { label: "Combinaciones posibles", values: ["Incluye absurdas: cargando y con error", "Solo las que existen de verdad"] },
          { label: "Leer los datos", values: ["Hay que revisar `datos` aunque sea éxito", "En la rama «exito», `datos` está garantizado"] },
        ],
      },
      {
        type: "check",
        question: "En la rama `case \"error\"` del ejemplo escribes `c.productos`. ¿Qué pasa?",
        options: [
          "Devuelve `undefined`, porque en un error no hay productos, y el código sigue sin problemas.",
          "Error de compilación: en esa rama `c` es la variante de error, sin `productos`.",
          "Funciona si antes hubo un éxito, porque `c` conserva los productos de la carga anterior.",
        ],
        answer: 1,
        explanation: "TypeScript ya estrechó `c` a `{ estado: \"error\"; mensaje: string }`. Esa variante no tiene `productos`, así que ni siquiera compila. El error se atrapa antes de ejecutar.",
      },
      { type: "h2", text: "Que no se escape ningún caso" },
      {
        type: "p",
        text: "Mañana alguien agrega un estado `\"vacio\"`. ¿Cómo te enteras de todos los `switch` que no lo tratan? Con una comprobación exhaustiva: en el `default`, el valor ya debería ser imposible. Si no lo es, falta un caso.",
      },
      {
        type: "term",
        term: "Comprobación exhaustiva",
        definition: "un truco para que TypeScript verifique que trataste todas las variantes de una unión: si queda alguna sin cubrir, el código no compila.",
      },
      {
        type: "code",
        lang: "ts",
        code: `function assertNever(x: never): never {
  throw new Error(\`Caso no contemplado: \${JSON.stringify(x)}\`);
}

function icono(c: Carga): string {
  switch (c.estado) {
    case "cargando": return "⏳";
    case "exito":    return "✅";
    case "error":    return "⚠️";
    default:         return assertNever(c); // si falta un caso, error aquí
  }
}`,
      },
      {
        type: "p",
        text: "Recuerda que `never` es el tipo sin valores. Si cubriste todos los casos, en el `default` no queda nada y `c` es `never`: compila. Si agregas `\"vacio\"` y olvidas tratarlo, `c` sería esa variante, que no encaja en `never`, y TypeScript marca la línea. Además, si llega un dato raro desde afuera, el `throw` lo frena al ejecutar.",
      },
      {
        type: "callout",
        tone: "tip",
        text: "La regla que usan los equipos: «haz que los estados imposibles no se puedan representar». Cada vez que veas varios booleanos que se excluyen entre sí (`cargando`, `enviado`, `fallido`), piensa en una unión discriminada.",
      },
      {
        type: "try",
        prompt: "Modela el pago de una compra con una unión discriminada: puede estar «pendiente», «aprobado» (con un número de operación) o «rechazado» (con un motivo). Usa `estado` como discriminante.",
        answer: "`type Pago = { estado: \"pendiente\" } | { estado: \"aprobado\"; operacion: string } | { estado: \"rechazado\"; motivo: string };`. Cada variante lleva solo los datos que tienen sentido en ese estado: un pago pendiente no tiene número de operación.",
      },
      {
        type: "check",
        question: "Agregas `{ estado: \"vacio\" }` a `Carga`. Tienes cinco funciones con `switch`: tres usan `assertNever` en el `default` y dos no. ¿Qué pasa?",
        options: [
          "Las cinco marcan error de compilación, porque TypeScript revisa todos los `switch` sobre `Carga`.",
          "Las tres con `assertNever` marcan error; las otras dos pueden quedar sin el caso nuevo sin aviso.",
          "Ninguna marca error hasta ejecutar, porque `assertNever` solo actúa en tiempo de ejecución.",
        ],
        answer: 1,
        explanation: "La comprobación exhaustiva es la que avisa. Por eso conviene usarla en todo `switch` sobre una unión discriminada. (Si una función anota su tipo de retorno, TypeScript también puede avisar que «no devuelve en todos los caminos».)",
      },
      { type: "h2", text: "Lo que viene" },
      {
        type: "p",
        text: "Ya modelas estados como un profesional. Antes de seguir, vas a conocer las salidas de emergencia del sistema de tipos (`any`, `unknown`, `as`) y por qué casi siempre conviene no usarlas.",
      },
    ],
    keyTakeaways: [
      "Una unión discriminada tiene una propiedad literal común que indica cuál variante es.",
      "Cada variante lleva solo sus datos: los estados imposibles dejan de poder escribirse.",
      "Un `switch` sobre el discriminante estrecha el tipo en cada caso.",
      "Con `assertNever` en el `default`, TypeScript avisa cuando falta un caso.",
    ],
    practice: ["typescript-areas-union-discriminada"],
  },
];

export default lessons;
