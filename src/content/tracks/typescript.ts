import type { Track } from "../types";

const track: Track = {
  slug: "typescript",
  title: "TypeScript de cero a producción",
  description:
    "Domina el sistema de tipos de TypeScript: desde inferencia y narrowing hasta tipos condicionales, validación en runtime, configuración estricta y migración de proyectos JavaScript reales.",
  kind: "tecnologia",
  icon: "🔷",
  skillIds: ["typescript"],
  lessons: [
    {
      slug: "typescript-por-que-y-tipos-basicos",
      title: "Por qué TypeScript y tipos básicos",
      summary:
        "Entiende qué aporta TypeScript sobre JavaScript, cómo funciona la inferencia y qué tipos básicos y configuración estricta usar desde el primer día.",
      skillId: "typescript",
      level: "principiante",
      minutes: 14,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "TypeScript es JavaScript con un sistema de tipos estático encima. Escribes el mismo lenguaje, pero añades información sobre la forma de tus datos para que el compilador y tu editor detecten errores antes de que el código llegue a producción. Hoy es el estándar de facto en proyectos profesionales de frontend y backend.",
        },
        { type: "h2", text: "Qué ganas y qué no" },
        {
          type: "list",
          items: [
            "Errores detectados al escribir: propiedades mal escritas, argumentos que faltan, valores que pueden ser `undefined`.",
            "Autocompletado y navegación precisos en el editor.",
            "Refactors seguros: renombrar una propiedad te muestra cada sitio afectado.",
            "Documentación viva: los tipos explican qué espera y devuelve cada función.",
          ],
        },
        {
          type: "p",
          text: "Lo que TypeScript **no** hace es validar datos en tiempo de ejecución. Los tipos se borran al compilar; el resultado es JavaScript normal. Si recibes JSON de una API externa, el compilador confía en lo que le digas. Para validar en runtime necesitas comprobaciones explícitas o una librería de esquemas como Zod o Valibot.",
        },
        { type: "h2", text: "Inferencia: anota lo justo" },
        {
          type: "p",
          text: "TypeScript deduce tipos a partir de los valores. Si escribes `const edad = 30`, ya sabe que es un número; no hace falta anotarlo. Una buena regla es anotar en las fronteras, es decir, en parámetros de funciones, tipos de retorno públicos y estructuras de datos compartidas, y dejar que la inferencia haga el resto.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// Tipos primitivos y arrays
let nombre: string = "Ana";
const activo = true;            // inferido como true (literal)
const puntuaciones: number[] = [8, 9, 10];
const par: [string, number] = ["edad", 30]; // tupla

// Objetos con interfaces o alias de tipo
interface Usuario {
  id: number;
  nombre: string;
  email?: string;          // opcional
  readonly creadoEn: Date; // no se puede reasignar
}

type Rol = "admin" | "editor" | "lector";

function describir(usuario: Usuario, rol: Rol): string {
  return \`\${usuario.nombre} (\${rol})\`;
}`,
          caption: "Anota parámetros y estructuras compartidas; deja el resto a la inferencia.",
        },
        { type: "h2", text: "interface o type" },
        {
          type: "p",
          text: "Ambos describen la forma de un objeto y en la mayoría de los casos son intercambiables. Las `interface` se pueden extender y fusionar, y suelen dar mensajes de error más legibles. Los alias `type` pueden representar cualquier cosa: uniones, tuplas, tipos de función o combinaciones. Muchos equipos usan `interface` para objetos y `type` para todo lo demás; lo importante es ser consistente.",
        },
        { type: "h2", text: "any, unknown y never" },
        {
          type: "list",
          items: [
            "`any` desactiva el chequeo de tipos. Es una salida de emergencia que se contagia: evítala.",
            "`unknown` representa algo cuyo tipo desconoces, pero te obliga a comprobarlo antes de usarlo. Es la alternativa segura a `any`.",
            "`never` representa algo que nunca ocurre, como una función que siempre lanza un error o una rama imposible.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `function parsear(json: string): unknown {
  return JSON.parse(json);
}

const dato = parsear('{"n": 1}');
// dato.n;  // Error: dato es unknown

if (typeof dato === "object" && dato !== null && "n" in dato) {
  console.log(dato.n); // ahora está permitido
}`,
        },
        { type: "h2", text: "Configura el modo estricto" },
        {
          type: "p",
          text: "El archivo `tsconfig.json` controla el comportamiento del compilador. La opción más importante es `\"strict\": true`, que activa entre otras `strictNullChecks`: sin ella, `null` y `undefined` se cuelan en cualquier tipo y pierdes buena parte del valor de TypeScript. Considera también `noUncheckedIndexedAccess`, que trata el acceso a arrays por índice como posiblemente `undefined`.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Empieza siempre en modo estricto. Activarlo más tarde en un proyecto grande genera cientos de errores de golpe; activarlo desde el principio no cuesta nada.",
        },
        {
          type: "p",
          text: "Para ejecutar TypeScript tienes varias opciones: compilar con `tsc`, usar las herramientas de tu framework o un bundler, o aprovechar que Node 22.18+ y Node 24 ejecutan archivos `.ts` directamente eliminando los tipos (type stripping), siempre que uses solo sintaxis borrable: nada de `enum` ni `namespace` con código; la opción `erasableSyntaxOnly` te avisa si te sales de ese subconjunto. En todos los casos, el chequeo de tipos se hace con `tsc --noEmit` o desde el editor, y conviene incluirlo en tu pipeline de integración continua.",
        },
        {
          type: "p",
          text: "Un último consejo: cuando el compilador se queje, resiste la tentación de silenciarlo con `as` o `any`. Casi siempre el error señala un caso real que tu código no contempla, y escucharlo es justo el motivo por el que usas TypeScript.",
        },
      ],
      keyTakeaways: [
        "TypeScript detecta errores en tiempo de compilación, pero no valida datos en runtime.",
        "Anota en las fronteras y deja el resto a la inferencia.",
        "Prefiere `unknown` sobre `any` cuando no conozcas el tipo.",
        "Activa `strict` desde el primer día.",
      ],
    },
    {
      slug: "typescript-inferencia-funciones-y-literales",
      title: "Inferencia, funciones y tipos literales",
      summary:
        "Aprende cómo TypeScript deduce tipos, cuándo ensancha literales, cómo tipar funciones, callbacks y sobrecargas, y para qué sirve `as const`.",
      skillId: "typescript",
      level: "principiante",
      minutes: 15,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La mayor parte de los tipos de un programa TypeScript bien escrito no los escribe nadie: los **infiere** el compilador. Entender cómo funciona la inferencia te ahorra anotaciones inútiles y, sobre todo, te ayuda a leer los mensajes de error cuando el tipo deducido no es el que esperabas.",
        },
        { type: "h2", text: "Cómo infiere TypeScript" },
        {
          type: "p",
          text: "El compilador mira el valor inicial de cada variable, el valor que devuelve cada función y el contexto en el que aparece una expresión. Con `let total = 0`, `total` es `number`. Con `const modo = \"oscuro\"`, `modo` es el tipo literal `\"oscuro\"`, porque una constante nunca cambiará de valor. A esta diferencia se le llama **ensanchamiento** (widening): con `let` el literal se ensancha a su tipo base, con `const` no.",
        },
        {
          type: "code",
          lang: "ts",
          code: `let contador = 0;              // number
const tema = "oscuro";         // "oscuro"
let otroTema = "oscuro";       // string (se ensancha)

const config = { tema: "oscuro", reintentos: 3 };
// { tema: string; reintentos: number }: las propiedades son mutables

const configFija = { tema: "oscuro", reintentos: 3 } as const;
// { readonly tema: "oscuro"; readonly reintentos: 3 }

const METODOS = ["GET", "POST", "PUT"] as const;
type Metodo = (typeof METODOS)[number]; // "GET" | "POST" | "PUT"`,
          caption: "`as const` congela literales y convierte arrays en tuplas de solo lectura.",
        },
        {
          type: "p",
          text: "El último ejemplo es un patrón muy común: defines una lista de valores en runtime con `as const` y derivas de ella el tipo unión con `typeof` e indexado por `number`. Así tienes una única fuente de verdad que sirve tanto para iterar en un `select` como para tipar parámetros.",
        },
        { type: "h2", text: "Tipar funciones" },
        {
          type: "p",
          text: "En las funciones, los **parámetros** siempre necesitan anotación (salvo que el contexto la aporte) y el **tipo de retorno** se infiere. Aun así, anotar el retorno en funciones exportadas es una buena práctica: documenta la intención, evita que un cambio interno altere sin querer la API pública y acelera el chequeo en proyectos grandes.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// Parámetros opcionales y valores por defecto
function saludar(nombre: string, saludo = "Hola", firma?: string): string {
  return firma ? \`\${saludo}, \${nombre}. \${firma}\` : \`\${saludo}, \${nombre}\`;
}

// Tipo de función como alias
type Comparador<T> = (a: T, b: T) => number;
const porEdad: Comparador<{ edad: number }> = (a, b) => a.edad - b.edad;

// Tipado contextual: 'p' se infiere sin anotarlo
const precios = [10, 25, 40];
const conIva = precios.map((p) => p * 1.21); // number[]

// Parámetros rest
function sumar(...valores: number[]): number {
  return valores.reduce((acc, v) => acc + v, 0);
}`,
        },
        {
          type: "p",
          text: "Fíjate en `precios.map((p) => ...)`: no anotas `p` porque TypeScript conoce la firma de `map` y sabe que el callback recibe un `number`. Este **tipado contextual** también funciona con manejadores de eventos, promesas y cualquier función que reciba otra función.",
        },
        { type: "h2", text: "void, undefined y funciones que nunca vuelven" },
        {
          type: "list",
          items: [
            "`void` indica que el valor de retorno no se debe usar. Un callback tipado como `() => void` puede devolver algo, pero quien lo llama lo ignora; por eso `forEach(x => lista.push(x))` compila.",
            "`undefined` es un valor concreto: una función que declara `: undefined` debe devolverlo de forma explícita o implícita.",
            "`never` es el retorno de funciones que siempre lanzan o entran en un bucle infinito, como `function fallar(msg: string): never { throw new Error(msg); }`.",
          ],
        },
        { type: "h2", text: "Sobrecargas" },
        {
          type: "p",
          text: "A veces una función devuelve tipos distintos según los argumentos. Las **sobrecargas** declaran varias firmas públicas y una implementación compatible con todas. Úsalas con moderación: en muchos casos una unión o un genérico expresan lo mismo con menos código.",
        },
        {
          type: "code",
          lang: "ts",
          code: `function parsearFecha(valor: string): Date;
function parsearFecha(valor: number): Date;
function parsearFecha(valor: string | number): Date {
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) throw new Error("Fecha inválida");
  return fecha;
}

parsearFecha("2026-03-01"); // ok
parsearFecha(1767225600000); // ok
// parsearFecha(true);        // Error: ninguna sobrecarga coincide`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "La firma de implementación no es visible para quien llama: solo cuentan las sobrecargas declaradas encima. Si olvidas declarar una combinación válida, los usuarios de la función no podrán usarla aunque la implementación la soporte.",
        },
        { type: "h2", text: "Cuándo sí anotar" },
        {
          type: "p",
          text: "La regla práctica es anotar en las **fronteras**: parámetros, retornos de funciones exportadas, propiedades de clases y variables que empiezan vacías, como `const ids: string[] = []` (sin anotación, un array vacío se infiere como `never[]` o evoluciona según su uso, lo que confunde). Dentro del cuerpo de una función, deja que la inferencia trabaje: anotaciones redundantes solo añaden ruido y pueden ensanchar tipos que el compilador habría deducido con más precisión.",
        },
        {
          type: "p",
          text: "Cuando dudes de qué ha inferido el compilador, pasa el cursor por encima de la variable en tu editor. Ese hábito, más que cualquier regla, es lo que te hará fluido en TypeScript.",
        },
      ],
      keyTakeaways: [
        "`const` conserva tipos literales; `let` y las propiedades de objetos los ensanchan.",
        "`as const` congela objetos y arrays, y permite derivar uniones desde valores en runtime.",
        "Anota parámetros y retornos públicos; deja que el tipado contextual infiera los callbacks.",
        "`void` significa que el retorno se ignora, `never` que la función nunca termina normalmente.",
        "Prefiere uniones o genéricos antes que sobrecargas cuando expresen lo mismo.",
      ],
    },
    {
      slug: "typescript-objetos-interfaces-y-clases",
      title: "Objetos, interfaces y clases",
      summary:
        "Modela datos con interfaces y alias, entiende el tipado estructural, las propiedades readonly y opcionales, y usa clases con modificadores de acceso.",
      skillId: "typescript",
      level: "principiante",
      minutes: 16,
      module: "Fundamentos",
      blocks: [
        {
          type: "p",
          text: "La mayoría de tus tipos describirán objetos: usuarios, pedidos, respuestas de API, configuraciones. En esta lección verás cómo los compara TypeScript, cómo extenderlos y cuándo tiene sentido usar clases en lugar de objetos planos.",
        },
        { type: "h2", text: "Tipado estructural" },
        {
          type: "p",
          text: "TypeScript usa **tipado estructural**: dos tipos son compatibles si tienen la misma forma, sin importar cómo se llamen. Si una función espera `{ nombre: string }`, cualquier objeto con una propiedad `nombre` de tipo string sirve, aunque tenga más propiedades. Esto encaja con la forma de trabajar de JavaScript, pero tiene una excepción importante: los **literales de objeto** pasados directamente se revisan contra propiedades de más (excess property checking), para atrapar errores de escritura.",
        },
        {
          type: "code",
          lang: "ts",
          code: `interface Contacto {
  nombre: string;
  email?: string;
}

function enviar(c: Contacto) { /* ... */ }

const cliente = { nombre: "Rosa", email: "rosa@ejemplo.com", vip: true };
enviar(cliente); // ok: tiene la forma necesaria

// enviar({ nombre: "Rosa", emial: "x@y.com" });
// Error: 'emial' no existe en Contacto (¿quisiste decir 'email'?)`,
        },
        { type: "h2", text: "Propiedades opcionales, readonly e índices" },
        {
          type: "list",
          items: [
            "`email?: string` significa que la propiedad puede faltar; al leerla obtienes `string | undefined`. Con `exactOptionalPropertyTypes` activado, además no puedes asignarle `undefined` explícitamente.",
            "`readonly id: string` impide reasignar la propiedad en el código tipado, aunque en runtime el objeto sigue siendo mutable. Para arrays usa `readonly T[]` o `ReadonlyArray<T>`.",
            "Las firmas de índice `[clave: string]: number` describen diccionarios con claves arbitrarias. Considera `Record<string, number>` o un `Map` si las claves son dinámicas.",
          ],
        },
        { type: "h2", text: "Extender y combinar" },
        {
          type: "p",
          text: "Las interfaces se extienden con `extends` y los alias se combinan con intersecciones `&`. Ambos sirven para construir tipos a partir de otros. Una diferencia práctica: si dos propiedades chocan, `extends` da un error claro en la declaración, mientras que `&` produce silenciosamente un tipo imposible como `string & number`, es decir, `never`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `interface Entidad {
  readonly id: string;
  creadoEn: Date;
}

interface Pedido extends Entidad {
  clienteId: string;
  lineas: ReadonlyArray<{ sku: string; cantidad: number; precio: number }>;
  estado: "borrador" | "pagado" | "enviado";
}

type ConAuditoria = { modificadoPor: string };
type PedidoAuditado = Pedido & ConAuditoria;

function total(p: Pedido): number {
  return p.lineas.reduce((acc, l) => acc + l.cantidad * l.precio, 0);
}`,
        },
        { type: "h2", text: "Clases con tipos" },
        {
          type: "p",
          text: "Las clases de TypeScript son clases de JavaScript con anotaciones. Añaden modificadores de acceso (`public`, `private`, `protected`), propiedades `readonly`, clases y métodos `abstract`, y la cláusula `implements` para comprobar que una clase cumple una interfaz.",
        },
        {
          type: "code",
          lang: "ts",
          code: `interface Repositorio<T> {
  buscar(id: string): Promise<T | undefined>;
  guardar(item: T): Promise<void>;
}

class RepositorioEnMemoria<T extends { id: string }> implements Repositorio<T> {
  #datos = new Map<string, T>(); // privado real de JavaScript

  constructor(private readonly nombre: string) {}

  async buscar(id: string) {
    return this.#datos.get(id);
  }

  async guardar(item: T) {
    this.#datos.set(item.id, item);
  }

  get tamanio(): number {
    return this.#datos.size;
  }
}`,
          caption: "`implements` solo comprueba la forma; no hereda ninguna implementación.",
        },
        {
          type: "callout",
          tone: "info",
          text: "`private` es una restricción del compilador que desaparece al compilar: con `(obj as any).campo` puedes leerlo en runtime. Los campos `#campo` son privados de verdad en JavaScript. Además, las propiedades de parámetro (`constructor(private nombre: string)`) no son sintaxis borrable, así que no funcionan con `erasableSyntaxOnly` ni con el type stripping de Node.",
        },
        { type: "h2", text: "¿Clases u objetos planos?" },
        {
          type: "p",
          text: "Gracias al tipado estructural, no necesitas clases para tener tipos. Para datos que viajan por la red o se guardan en una base de datos, interfaces y objetos planos son más simples: se serializan con `JSON.stringify` sin perder nada. Las clases brillan cuando hay estado interno con invariantes que proteger, como una conexión, una caché o un agregado de dominio, o cuando necesitas `instanceof` para distinguir errores personalizados.",
        },
        {
          type: "p",
          text: "Un error común es comprobar con `instanceof` un objeto que llegó como JSON: nunca será instancia de tu clase, porque solo tiene la forma. Para esos casos, usa uniones discriminadas o validación con esquemas, que verás más adelante en la ruta.",
        },
      ],
      keyTakeaways: [
        "TypeScript compara tipos por su forma (tipado estructural), no por su nombre.",
        "Los literales de objeto se revisan contra propiedades de más para atrapar erratas.",
        "`extends` en interfaces da errores más claros que las intersecciones `&` ante conflictos.",
        "`private` es solo de compilación; `#campo` es privado real en runtime.",
        "Usa objetos planos para datos y clases para estado con invariantes.",
      ],
    },
    {
      slug: "typescript-uniones-narrowing-tipos-discriminados",
      title: "Uniones, narrowing y tipos discriminados",
      summary:
        "Modela estados con uniones de tipos, estrecha valores con narrowing y usa uniones discriminadas para que el compilador cubra cada caso.",
      skillId: "typescript",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Gran parte del poder de TypeScript no está en anotar números y strings, sino en describir con precisión qué formas puede tomar un dato. Las **uniones** y el **narrowing** te permiten modelar la realidad de tu aplicación y conseguir que el compilador te avise cuando olvidas un caso.",
        },
        { type: "h2", text: "Tipos unión y literales" },
        {
          type: "p",
          text: "Una unión `A | B` indica que un valor puede ser de un tipo o de otro. Combinadas con tipos literales, las uniones sustituyen a muchos enums y cadenas mágicas: `type Talla = 'S' | 'M' | 'L'` solo acepta esos tres valores y el editor los autocompleta.",
        },
        {
          type: "p",
          text: "Sobre una unión solo puedes usar lo que es común a todos sus miembros. Si tienes `string | number`, no puedes llamar a `toUpperCase()` directamente, porque los números no tienen ese método. Primero tienes que estrechar el tipo.",
        },
        { type: "h2", text: "Narrowing: estrechar el tipo" },
        {
          type: "p",
          text: "El compilador analiza el flujo de tu código y, dentro de cada rama, reduce el tipo según las comprobaciones que hayas hecho. Las herramientas más comunes son:",
        },
        {
          type: "list",
          items: [
            "`typeof` para primitivos: `typeof x === 'string'`.",
            "`instanceof` para clases: `error instanceof Error`.",
            "El operador `in` para comprobar si existe una propiedad.",
            "Comparaciones de igualdad, incluidas las comprobaciones contra `null` y `undefined`.",
            "Retornos tempranos: tras un `if (!usuario) return;`, el resto de la función sabe que `usuario` existe.",
          ],
        },
        {
          type: "p",
          text: "También puedes escribir tus propios **type guards**: funciones cuyo retorno se declara como `valor is Tipo`. Cuando devuelven `true`, el compilador estrecha el tipo en la rama correspondiente. Desde TypeScript 5.5, muchas funciones simples se infieren como type guards automáticamente, por ejemplo en un `filter` que descarta `undefined`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `interface Gato { tipo: "gato"; maullar(): string }
interface Perro { tipo: "perro"; ladrar(): string }

function esGato(animal: Gato | Perro): animal is Gato {
  return animal.tipo === "gato";
}

const valores = [1, undefined, 3];
const numeros = valores.filter((v) => v !== undefined); // number[] desde TS 5.5

function hablar(a: Gato | Perro) {
  return esGato(a) ? a.maullar() : a.ladrar();
}`,
          caption: "Un type guard es una promesa: si su lógica está mal, el compilador te creerá igual.",
        },
        { type: "h2", text: "Uniones discriminadas" },
        {
          type: "p",
          text: "Una **unión discriminada** es una unión de objetos que comparten una propiedad literal, el discriminante, cuyo valor identifica cada variante. Es el patrón ideal para modelar estados, eventos o respuestas que pueden tomar formas distintas.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type EstadoPeticion<T> =
  | { estado: "inactivo" }
  | { estado: "cargando" }
  | { estado: "exito"; datos: T }
  | { estado: "error"; mensaje: string };

function render(e: EstadoPeticion<string[]>): string {
  switch (e.estado) {
    case "inactivo":
      return "Pulsa buscar";
    case "cargando":
      return "Cargando...";
    case "exito":
      return e.datos.join(", "); // aquí datos existe
    case "error":
      return \`Error: \${e.mensaje}\`;
    default: {
      const imposible: never = e; // falla si falta un caso
      return imposible;
    }
  }
}`,
          caption: "Cada rama del switch conoce exactamente qué propiedades están disponibles.",
        },
        {
          type: "p",
          text: "Fíjate en dos cosas. Primero, en la rama `exito` puedes usar `e.datos` sin comprobaciones, porque el compilador sabe qué variante tienes. Segundo, el bloque `default` asigna `e` a una variable de tipo `never`. Si mañana alguien añade un estado nuevo y olvida tratarlo, ese código deja de compilar. Esto se llama **comprobación exhaustiva**.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "Haz que los estados imposibles sean irrepresentables. En lugar de un objeto con `cargando: boolean`, `error?: string` y `datos?: T`, que permite combinaciones absurdas como cargando y con error a la vez, usa una unión discriminada con una variante por estado real.",
        },
        { type: "h2", text: "Aserciones y satisfies" },
        {
          type: "p",
          text: "Una aserción con `as` le dice al compilador que confíe en ti. Úsala con moderación: si te equivocas, el error aparecerá en runtime. La aserción no negativa `valor!` es igual de peligrosa, porque elimina `null` y `undefined` sin comprobar nada.",
        },
        {
          type: "p",
          text: "El operador `satisfies` es una alternativa más segura en muchos casos. Comprueba que un valor cumple un tipo, pero conserva el tipo más específico inferido. Por ejemplo, `const rutas = { inicio: '/', perfil: '/perfil' } satisfies Record<string, string>` valida la forma del objeto y a la vez mantiene las claves exactas para el autocompletado.",
        },
        {
          type: "p",
          text: "Cuando domines este patrón empezarás a verlo en todas partes: reducers, mensajes entre procesos, resultados de operaciones que pueden fallar o formas geométricas. Cada vez que te descubras escribiendo varios booleanos que se excluyen entre sí, piensa en una unión discriminada.",
        },
      ],
      keyTakeaways: [
        "Las uniones con literales sustituyen a muchas cadenas mágicas y enums.",
        "El compilador estrecha tipos con `typeof`, `instanceof`, `in` e igualdades.",
        "Las uniones discriminadas modelan estados y hacen imposibles las combinaciones inválidas.",
        "Usa `never` para comprobar que un `switch` cubre todos los casos.",
        "Prefiere `satisfies` y el narrowing sobre las aserciones `as` y `!`.",
      ],
    },
    {
      slug: "typescript-genericos-y-utility-types",
      title: "Genéricos y utility types",
      summary:
        "Escribe funciones y tipos reutilizables con genéricos y restricciones, y transforma tipos existentes con Partial, Pick, Omit, Record y compañía.",
      skillId: "typescript",
      level: "intermedio",
      minutes: 18,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "Los **genéricos** son parámetros para tipos. Igual que una función recibe valores y trabaja con ellos sin conocerlos de antemano, un tipo genérico recibe otros tipos. Gracias a ellos puedes escribir utilidades reutilizables sin renunciar a la seguridad, y entender las librerías que usas a diario.",
        },
        { type: "h2", text: "Tu primera función genérica" },
        {
          type: "p",
          text: "Imagina una función que devuelve el primer elemento de un array. Con `any` perderías el tipo del resultado; con un genérico, el tipo de salida depende del de entrada.",
        },
        {
          type: "code",
          lang: "ts",
          code: `function primero<T>(lista: readonly T[]): T | undefined {
  return lista[0];
}

const n = primero([1, 2, 3]);      // number | undefined
const s = primero(["a", "b"]);     // string | undefined

// Restricciones con extends
function porId<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

// keyof para relacionar parámetros
function leer<T, K extends keyof T>(obj: T, clave: K): T[K] {
  return obj[clave];
}

const usuario = { nombre: "Lía", edad: 28 };
const edad = leer(usuario, "edad"); // number
// leer(usuario, "email");          // Error: no es una clave válida`,
          caption: "TypeScript infiere T a partir de los argumentos; casi nunca necesitas escribirlo.",
        },
        {
          type: "p",
          text: "La cláusula `extends` restringe qué tipos son aceptables: en `porId`, cualquier objeto con una propiedad `id` de tipo string sirve, y la función devuelve exactamente ese tipo, con todas sus demás propiedades. En `leer`, `K extends keyof T` garantiza que la clave existe y `T[K]` devuelve el tipo de esa propiedad concreta.",
        },
        {
          type: "p",
          text: "Dos herramientas recientes afinan la inferencia. Un parámetro `const T` (TypeScript 5.0) infiere literales en lugar de tipos anchos: `function rutas<const T extends readonly string[]>(r: T)` llamado con `['/a', '/b']` obtiene la tupla `readonly ['/a', '/b']`. Y `NoInfer<T>` (5.4) impide que un argumento participe en la inferencia: en `function elegir<T extends string>(opciones: T[], porDefecto: NoInfer<T>)`, el valor por defecto debe ser una de las opciones, en vez de ampliar la unión.",
        },
        { type: "h2", text: "Tipos genéricos" },
        {
          type: "p",
          text: "También puedes parametrizar interfaces y alias. Un patrón muy útil es representar resultados que pueden fallar sin lanzar excepciones:",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Resultado<T, E = Error> =
  | { ok: true; valor: T }
  | { ok: false; error: E };

async function obtenerJson<T>(url: string): Promise<Resultado<T>> {
  try {
    const res = await fetch(url);
    if (!res.ok) return { ok: false, error: new Error(\`HTTP \${res.status}\`) };
    return { ok: true, valor: (await res.json()) as T };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e : new Error(String(e)) };
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "El `as T` de `obtenerJson` es una promesa que haces al compilador, no una validación. Si la API devuelve otra cosa, TypeScript no lo sabrá. En fronteras con el exterior, valida con un esquema y deriva el tipo de él.",
        },
        { type: "h2", text: "Utility types integrados" },
        {
          type: "p",
          text: "TypeScript incluye tipos genéricos que transforman otros tipos. Te evitan duplicar definiciones y mantienen todo sincronizado con una única fuente de verdad:",
        },
        {
          type: "list",
          items: [
            "`Partial<T>`: todas las propiedades opcionales, útil para actualizaciones parciales.",
            "`Required<T>`: todas obligatorias.",
            "`Readonly<T>`: impide reasignar propiedades.",
            "`Pick<T, 'a' | 'b'>` y `Omit<T, 'c'>`: seleccionan o descartan propiedades.",
            "`Record<K, V>`: objeto con claves de tipo K y valores de tipo V.",
            "`ReturnType<F>`, `Parameters<F>` y `Awaited<P>`: extraen tipos de funciones y promesas.",
            "`NonNullable<T>`: elimina `null` y `undefined`.",
          ],
        },
        {
          type: "code",
          lang: "ts",
          code: `interface Producto {
  id: string;
  nombre: string;
  precio: number;
  stock: number;
}

type NuevoProducto = Omit<Producto, "id">;
type CambiosProducto = Partial<NuevoProducto>;
type ResumenProducto = Pick<Producto, "id" | "nombre">;
type StockPorAlmacen = Record<"madrid" | "lima", number>;

function actualizar(id: string, cambios: CambiosProducto) {
  // cambios.precio es number | undefined
}`,
        },
        { type: "h2", text: "Un vistazo a los tipos mapeados" },
        {
          type: "p",
          text: "Los utility types están construidos con **tipos mapeados**, que recorren las claves de otro tipo. Por ejemplo, `Partial` se define esencialmente como `{ [K in keyof T]?: T[K] }`. Con la misma técnica, más los tipos condicionales con `extends ? :` e `infer`, puedes crear tus propias transformaciones; los verás a fondo en el módulo avanzado.",
        },
        {
          type: "p",
          text: "Aun así, ten cuidado con la sofisticación. Un tipo que nadie del equipo entiende es deuda técnica. La regla práctica: usa genéricos cuando un tipo relaciona entradas con salidas, prefiere los utility types estándar antes que inventar los tuyos y, si un tipo necesita un comentario largo para explicarse, considera simplificarlo.",
        },
        {
          type: "p",
          text: "Una pista útil para saber si necesitas un genérico: si el parámetro de tipo aparece una sola vez en la firma, probablemente sobra. Los genéricos tienen sentido cuando conectan dos o más posiciones, como la entrada y la salida de una función.",
        },
      ],
      keyTakeaways: [
        "Los genéricos conectan los tipos de entrada con los de salida sin perder información.",
        "Restringe genéricos con `extends` y relaciona claves con `keyof` y `T[K]`.",
        "Los utility types como `Partial`, `Pick`, `Omit` y `Record` evitan duplicar definiciones.",
        "Un `as T` no valida nada: valida los datos externos en runtime.",
        "Prefiere tipos sencillos y legibles a construcciones ingeniosas.",
      ],
    },
    {
      slug: "typescript-modulos-y-archivos-de-declaracion",
      title: "Módulos, imports de tipos y archivos de declaración",
      summary:
        "Organiza código con módulos ES, usa `import type`, entiende los archivos `.d.ts`, tipa librerías sin tipos y amplía tipos globales con seguridad.",
      skillId: "typescript",
      level: "intermedio",
      minutes: 17,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "En un proyecto real, los tipos viven repartidos en decenas de archivos y dependen de librerías externas. Saber cómo TypeScript resuelve módulos y de dónde saca los tipos de un paquete te evita horas peleando con errores del tipo \"Could not find a declaration file for module\".",
        },
        { type: "h2", text: "Módulos ES y tipos" },
        {
          type: "p",
          text: "Cualquier archivo con un `import` o `export` de nivel superior es un **módulo**: sus declaraciones son locales salvo que las exportes. Los tipos se exportan e importan igual que los valores, pero conviene marcarlos con `import type`. Así queda claro que el import desaparece al compilar, y herramientas como esbuild, Vite o el type stripping de Node, que transpilan archivo por archivo, no tienen que adivinar si algo es un tipo.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/dominio/pedido.ts
export interface Pedido {
  id: string;
  total: number;
}
export function crearPedido(total: number): Pedido {
  return { id: crypto.randomUUID(), total };
}

// src/servicios/facturacion.ts
import type { Pedido } from "../dominio/pedido.js";
import { crearPedido } from "../dominio/pedido.js";
// o, en una sola línea: import { crearPedido, type Pedido } from "../dominio/pedido.js";

export function facturar(p: Pedido) {
  return \`Factura \${p.id}: \${p.total.toFixed(2)}\`;
}`,
          caption: "Con `module: nodenext`, los imports relativos llevan la extensión `.js` del archivo emitido (o `.ts` con `rewriteRelativeImportExtensions`).",
        },
        {
          type: "p",
          text: "La opción `verbatimModuleSyntax` hace obligatoria esta disciplina: todo import que solo se use como tipo debe llevar `type`, y lo que no lo lleve se conserva tal cual en el JavaScript emitido. Es la configuración recomendada hoy, porque elimina sorpresas cuando un import se borraba o se mantenía según heurísticas.",
        },
        { type: "h2", text: "Resolución de módulos" },
        {
          type: "list",
          items: [
            "`moduleResolution: \"bundler\"` (con `module: \"esnext\"` o `\"preserve\"`) imita a Vite, esbuild o webpack: permite imports sin extensión y respeta el campo `exports` de `package.json`.",
            "`module: \"nodenext\"` sigue exactamente las reglas de Node: distingue ESM de CommonJS según `\"type\"` del `package.json` y la extensión (`.mts`, `.cts`), y exige extensiones en imports relativos.",
            "Para librerías publicadas en npm, usa `nodenext`: si compila ahí, funciona tanto en Node como en bundlers.",
            "Los alias como `@/componentes` se configuran en `paths`, pero el runtime o el bundler también deben conocerlos; TypeScript no reescribe esas rutas.",
          ],
        },
        { type: "h2", text: "Archivos de declaración (.d.ts)" },
        {
          type: "p",
          text: "Un archivo `.d.ts` contiene solo tipos: describe la forma de un código JavaScript que existe en otro lugar. Cuando instalas un paquete, TypeScript busca sus tipos en este orden aproximado: el campo `types` o las condiciones `exports` del propio paquete, y después el paquete `@types/nombre` mantenido por DefinitelyTyped. Si no encuentra nada, el import es `any` implícito y, en modo estricto, un error.",
        },
        {
          type: "code",
          lang: "ts",
          code: `// src/tipos/legacy-slugify.d.ts
// Tipos mínimos para un paquete JS sin tipos
declare module "legacy-slugify" {
  export interface OpcionesSlug {
    separador?: string;
    minusculas?: boolean;
  }
  export default function slugify(texto: string, opciones?: OpcionesSlug): string;
}

// src/tipos/entorno.d.ts
// Ampliar una interfaz global existente (declaration merging)
declare global {
  interface Window {
    __CONFIG__: { apiUrl: string; version: string };
  }
}
export {}; // convierte el archivo en módulo para que 'declare global' sea válido`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Un `declare module 'x';` sin cuerpo silencia el error, pero convierte todo el paquete en `any`. Úsalo solo como paso temporal y escribe al menos las firmas que realmente usas: unas pocas líneas bien tipadas valen más que un paquete entero sin tipos.",
        },
        { type: "h2", text: "Ampliar tipos de librerías" },
        {
          type: "p",
          text: "Las interfaces se **fusionan**: si declaras dos veces `interface Request` en el mismo ámbito, TypeScript combina sus propiedades. Las librerías aprovechan esto para que tú amplíes sus tipos. Por ejemplo, en Express se amplía `Request` para añadir el usuario autenticado, en SvelteKit `App.Locals` y en Vue `ComponentCustomProperties`. Esta técnica se llama **module augmentation** y se escribe dentro de `declare module 'paquete' { ... }` en un archivo que sea módulo.",
        },
        { type: "h2", text: "Publicar tipos de tu propia librería" },
        {
          type: "p",
          text: "Si publicas un paquete, activa `declaration: true` para que `tsc` genere los `.d.ts` junto al JavaScript, y apunta a ellos desde `exports` con la condición `types` primero. La opción `isolatedDeclarations` (TypeScript 5.5) exige anotar los tipos de todo lo exportado, de modo que otras herramientas puedan generar declaraciones archivo por archivo, mucho más rápido. Antes de publicar, herramientas como `@arethetypeswrong/cli` detectan configuraciones de `exports` que rompen a usuarios de ESM o CommonJS.",
        },
        {
          type: "code",
          lang: "json",
          code: `{
  "name": "@acme/utilidades",
  "type": "module",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "default": "./dist/index.js"
    }
  },
  "files": ["dist"]
}`,
        },
      ],
      keyTakeaways: [
        "Usa `import type` y `verbatimModuleSyntax` para que los imports de tipos sean explícitos.",
        "Elige `moduleResolution: bundler` en apps con bundler y `nodenext` para Node y librerías.",
        "Los `.d.ts` describen JavaScript existente; los tipos vienen del paquete o de `@types`.",
        "Amplía tipos de librerías con declaration merging y module augmentation, no con `any`.",
      ],
    },
    {
      slug: "typescript-tsconfig-y-modo-estricto",
      title: "tsconfig a fondo y modo estricto",
      summary:
        "Configura `tsconfig.json` para apps y librerías: strict, noUncheckedIndexedAccess, target, lib, project references y chequeo de tipos en CI.",
      skillId: "typescript",
      level: "intermedio",
      minutes: 16,
      module: "Intermedio",
      blocks: [
        {
          type: "p",
          text: "El archivo `tsconfig.json` decide cuánta protección te da TypeScript. Dos proyectos con el mismo código pueden tener niveles de seguridad muy distintos según sus opciones. Aquí verás las que importan de verdad y por qué.",
        },
        { type: "h2", text: "Una base moderna" },
        {
          type: "code",
          lang: "json",
          code: `{
  "compilerOptions": {
    "target": "es2023",
    "lib": ["es2023", "dom", "dom.iterable"],
    "module": "esnext",
    "moduleResolution": "bundler",
    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src"]
}`,
          caption: "Configuración típica de una app con bundler: el bundler emite, `tsc` solo chequea.",
        },
        { type: "h2", text: "Qué activa strict" },
        {
          type: "list",
          items: [
            "`strictNullChecks`: `null` y `undefined` dejan de ser asignables a cualquier tipo. Es la opción con más impacto.",
            "`noImplicitAny`: prohíbe parámetros y variables cuyo tipo acabaría siendo `any` sin que lo digas.",
            "`strictFunctionTypes`: compara parámetros de funciones de forma contravariante, atrapando callbacks incompatibles.",
            "`strictPropertyInitialization`: obliga a inicializar las propiedades de clase en el constructor.",
            "`useUnknownInCatchVariables`: la variable de un `catch` es `unknown`, no `any`, porque se puede lanzar cualquier cosa.",
            "Además `strictBindCallApply`, `alwaysStrict` y `noImplicitThis`.",
          ],
        },
        {
          type: "p",
          text: "Las nuevas opciones estrictas se añaden a `strict` con el tiempo, así que actualizar TypeScript puede descubrir errores nuevos. Es deseable: fija la versión de TypeScript en `package.json` y actualízala de forma deliberada, revisando las notas de la versión.",
        },
        { type: "h2", text: "Más allá de strict" },
        {
          type: "p",
          text: "`noUncheckedIndexedAccess` es la opción que más bugs reales atrapa fuera de `strict`: hace que `lista[i]` y `mapa[clave]` devuelvan `T | undefined`, porque nada garantiza que ese índice exista. Al principio parece molesta, pero te obliga a manejar exactamente los casos que provocan los `Cannot read properties of undefined` en producción.",
        },
        {
          type: "code",
          lang: "ts",
          code: `const precios: Record<string, number> = { cafe: 2.5 };

const p = precios["te"];  // number | undefined con noUncheckedIndexedAccess
// p.toFixed(2);           // Error: p puede ser undefined

const total = (precios["te"] ?? 0) * 2; // manejo explícito

const [primero] = [10, 20]; // number | undefined
for (const x of [10, 20]) {
  // dentro de for...of, x es number: el iterador garantiza que existe
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "`skipLibCheck: true` salta el chequeo de los `.d.ts` de `node_modules`. Acelera mucho la compilación y evita errores en tipos de terceros que no puedes arreglar; tus propios archivos se siguen revisando por completo.",
        },
        { type: "h2", text: "target, lib y el entorno real" },
        {
          type: "p",
          text: "`target` controla a qué versión de JavaScript se baja la sintaxis y `lib` qué APIs existen en el entorno. Son independientes: puedes emitir ES2022 y, aun así, olvidar `dom` en `lib` y no tener `document`. En Node, no incluyas `dom` e instala `@types/node` en la versión de Node que usas en producción; si no, podrás llamar a APIs que tu runtime no tiene.",
        },
        { type: "h2", text: "Proyectos grandes y monorepos" },
        {
          type: "p",
          text: "Con **project references** divides el código en varios `tsconfig` que se compilan de forma incremental con `tsc --build`. Cada subproyecto declara `composite: true` y referencia a sus dependencias. En monorepos es habitual un `tsconfig.base.json` con las opciones comunes y un `tsconfig.json` por paquete que lo extiende con `extends`. El compilador nativo de TypeScript (escrito en Go, la línea 7.x) multiplica la velocidad de chequeo en estos proyectos, pero las opciones de configuración siguen siendo las mismas.",
        },
        { type: "h2", text: "Chequeo de tipos en el pipeline" },
        {
          type: "p",
          text: "Vite, esbuild, swc o Node solo eliminan tipos: **no los comprueban**. Un proyecto puede arrancar en desarrollo con errores de tipos. Por eso necesitas un paso explícito `tsc --noEmit` (o `vue-tsc`, `svelte-check` en frameworks) en CI y, opcionalmente, en un hook de pre-commit. Trátalo como un test más: si falla, no se fusiona.",
        },
        {
          type: "p",
          text: "Si heredas un proyecto con cientos de errores al activar `strict`, no lo desactives: activa las opciones una a una (`noImplicitAny` primero, `strictNullChecks` después), o aísla el código antiguo en un subproyecto con su propio `tsconfig` menos estricto mientras el código nuevo vive en uno estricto. Lo importante es que la cifra de errores solo pueda bajar: muchos equipos guardan el recuento en CI y fallan el build si aumenta.",
        },
      ],
      keyTakeaways: [
        "`strict` es el mínimo; añade `noUncheckedIndexedAccess` para atrapar accesos inseguros.",
        "`target` baja la sintaxis y `lib` define las APIs disponibles: ajústalos al entorno real.",
        "Los bundlers no comprueban tipos: ejecuta `tsc --noEmit` en CI.",
        "En monorepos usa un `tsconfig` base con `extends` y project references.",
      ],
    },
    {
      slug: "typescript-tipos-mapeados-condicionales-y-template-literals",
      title: "Tipos mapeados, condicionales y template literal types",
      summary:
        "Crea tus propias transformaciones de tipos con `keyof`, tipos mapeados, `extends ? :`, `infer` y template literal types, sin perder legibilidad.",
      skillId: "typescript",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "El sistema de tipos de TypeScript es, en sí mismo, un pequeño lenguaje de programación: tiene bucles (tipos mapeados), condicionales (tipos condicionales), variables (`infer`) y manipulación de cadenas (template literal types). Con estas piezas están construidos `Partial`, `ReturnType` o los tipos de rutas de los frameworks modernos.",
        },
        { type: "h2", text: "keyof, typeof y accesos indexados" },
        {
          type: "p",
          text: "`keyof T` produce la unión de las claves de T; `T[K]` el tipo de la propiedad K; `typeof valor` el tipo de un valor existente. Combinados, te permiten derivar tipos de tus datos en lugar de duplicarlos.",
        },
        { type: "h2", text: "Tipos mapeados" },
        {
          type: "p",
          text: "Un tipo mapeado recorre un conjunto de claves y produce una propiedad por cada una. Puedes añadir o quitar modificadores con `+`/`-` (`-readonly`, `-?`) y renombrar claves con la cláusula `as`, que además filtra claves si el resultado es `never`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Mutable<T> = { -readonly [K in keyof T]: T[K] };

// Renombrar claves: genera getters a partir de las propiedades
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

interface Persona { nombre: string; edad: number }
type GettersPersona = Getters<Persona>;
// { getNombre: () => string; getEdad: () => number }

// Filtrar: solo las claves cuyo valor es función
type MetodosDe<T> = {
  [K in keyof T as T[K] extends (...args: never[]) => unknown ? K : never]: T[K];
};`,
        },
        { type: "h2", text: "Tipos condicionales e infer" },
        {
          type: "p",
          text: "`A extends B ? X : Y` elige un tipo según si A es asignable a B. Con `infer` capturas una parte del tipo dentro de la condición. Así se define, por ejemplo, `ReturnType`: `T extends (...args: any) => infer R ? R : never`.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type ElementoDe<T> = T extends readonly (infer E)[] ? E : never;
type A = ElementoDe<string[]>;            // string

type Desempaquetar<T> = T extends Promise<infer V> ? Desempaquetar<V> : T;
type B = Desempaquetar<Promise<Promise<number>>>; // number (como Awaited)

// Distributividad: sobre una unión, el condicional se aplica a cada miembro
type SinNull<T> = T extends null | undefined ? never : T;
type C = SinNull<string | null | undefined>; // string

// Envolver en [] desactiva la distribución
type EsString<T> = [T] extends [string] ? true : false;
type D = EsString<string | number>; // false`,
        },
        {
          type: "callout",
          tone: "info",
          text: "La distribución solo ocurre cuando el tipo comprobado es un parámetro genérico desnudo (`T extends ...`). Es lo que hace que `Exclude<'a' | 'b', 'a'>` devuelva `'b'`. Si quieres tratar la unión como un todo, envuelve ambos lados en una tupla.",
        },
        { type: "h2", text: "Template literal types" },
        {
          type: "p",
          text: "Los template literal types construyen y descomponen cadenas a nivel de tipos. Junto con `infer` permiten, por ejemplo, extraer los parámetros de una ruta como `/usuarios/:id/posts/:postId`, que es exactamente lo que hacen routers tipados como los de Hono, tRPC o TanStack Router.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Evento = \`on\${Capitalize<"click" | "focus">}\`; // "onClick" | "onFocus"

type ParamsDe<R extends string> =
  R extends \`\${string}:\${infer P}/\${infer Resto}\`
    ? { [K in P | keyof ParamsDe<Resto>]: string }
    : R extends \`\${string}:\${infer P}\`
      ? { [K in P]: string }
      : {};

type P = ParamsDe<"/usuarios/:id/posts/:postId">;
// { id: string; postId: string }

function ruta<R extends string>(patron: R, params: ParamsDe<R>): string {
  return patron.replace(/:(\\w+)/g, (_, k: string) =>
    encodeURIComponent((params as Record<string, string>)[k] ?? ""),
  );
}

ruta("/usuarios/:id", { id: "42" });       // ok
// ruta("/usuarios/:id", { userId: "42" }); // Error`,
          caption: "El tipo guía al usuario; la implementación sigue siendo JavaScript normal con un cast acotado.",
        },
        { type: "h2", text: "Límites y buenas prácticas" },
        {
          type: "list",
          items: [
            "Los tipos recursivos tienen un límite de profundidad: si ves \"Type instantiation is excessively deep\", simplifica o acota la recursión.",
            "Cada tipo complejo cuesta tiempo de compilación y empeora los mensajes de error. Mide con `tsc --extendedDiagnostics` si el editor se vuelve lento.",
            "Escribe tests de tipos: `expectTypeOf` de Vitest o pares `// @ts-expect-error` documentan y protegen el comportamiento esperado.",
            "Reserva esta maquinaria para código de infraestructura (routers, ORMs, clientes de API). En la lógica de negocio, tipos simples y explícitos son más mantenibles.",
          ],
        },
        {
          type: "p",
          text: "Una buena prueba antes de añadir un tipo ingenioso: ¿un compañero que no lo escribió entendería el mensaje de error que produce? Si la respuesta es no, quizá un genérico más sencillo o una sobrecarga explícita sea mejor inversión.",
        },
      ],
      keyTakeaways: [
        "Los tipos mapeados recorren claves; con `as` puedes renombrarlas o filtrarlas.",
        "Los condicionales con `infer` extraen partes de un tipo y se distribuyen sobre uniones.",
        "Los template literal types construyen y analizan cadenas, base de los routers tipados.",
        "Protege los tipos complejos con tests de tipos y úsalos solo donde aporten mucho.",
      ],
    },
    {
      slug: "typescript-patrones-avanzados-de-diseno-con-tipos",
      title: "Patrones avanzados: branded types, Result y máquinas de estado",
      summary:
        "Aplica patrones de diseño con tipos: branded types para IDs, Result en vez de excepciones, máquinas de estado tipadas y varianza explicada.",
      skillId: "typescript",
      level: "avanzado",
      minutes: 20,
      module: "Avanzado",
      blocks: [
        {
          type: "p",
          text: "Conocer la sintaxis avanzada no basta: lo valioso es usarla para que **los errores de diseño no compilen**. En esta lección verás patrones que equipos senior aplican en código de producción para que el compilador vigile reglas de negocio.",
        },
        { type: "h2", text: "Branded types: distinguir lo que tiene la misma forma" },
        {
          type: "p",
          text: "Con tipado estructural, un `UsuarioId` y un `PedidoId` que sean `string` son intercambiables, y nada impide pasar uno por otro. Un **branded type** añade una marca fantasma que solo existe en el sistema de tipos. El único modo de obtener el tipo marcado es pasar por una función que valida.",
        },
        {
          type: "code",
          lang: "ts",
          code: `declare const marca: unique symbol;
type Brand<T, B extends string> = T & { readonly [marca]: B };

type UsuarioId = Brand<string, "UsuarioId">;
type Email = Brand<string, "Email">;

function parseEmail(valor: string): Email | null {
  const limpio = valor.trim().toLowerCase();
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(limpio) ? (limpio as Email) : null;
}

function enviarBienvenida(destino: Email) { /* ... */ }

const e = parseEmail("Ana@Ejemplo.com");
if (e) enviarBienvenida(e);
// enviarBienvenida("sin-validar@x.com"); // Error: string no es Email`,
          caption: "La validación ocurre una vez en la frontera; después el tipo garantiza que ya se hizo.",
        },
        { type: "h2", text: "Result: errores como valores" },
        {
          type: "p",
          text: "Las excepciones no aparecen en la firma de una función: TypeScript no puede avisarte de que olvidaste manejarlas. Para errores esperables (validación, recurso no encontrado, saldo insuficiente) un tipo **Result** hace que el fallo forme parte del contrato y obliga a quien llama a tratarlo. Reserva las excepciones para lo verdaderamente excepcional: bugs, fallos de infraestructura.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };

const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

type ErrorRetiro = "saldo_insuficiente" | "cuenta_bloqueada";

function retirar(saldo: number, monto: number, bloqueada: boolean): Result<number, ErrorRetiro> {
  if (bloqueada) return err("cuenta_bloqueada");
  if (monto > saldo) return err("saldo_insuficiente");
  return ok(saldo - monto);
}

const r = retirar(100, 30, false);
if (r.ok) console.log(r.value);       // number
else console.log(\`No se pudo: \${r.error}\`);`,
        },
        { type: "h2", text: "Máquinas de estado tipadas" },
        {
          type: "p",
          text: "Combinando uniones discriminadas para estados y eventos, puedes escribir un reducer donde cada transición válida está tipada y las inválidas se manejan explícitamente. Es la misma idea que usan XState, los reducers de React o los flujos de pago en backend.",
        },
        {
          type: "code",
          lang: "ts",
          code: `type Estado =
  | { tipo: "inactivo" }
  | { tipo: "subiendo"; progreso: number }
  | { tipo: "listo"; url: string }
  | { tipo: "fallido"; motivo: string };

type Evento =
  | { tipo: "INICIAR" }
  | { tipo: "PROGRESO"; valor: number }
  | { tipo: "COMPLETAR"; url: string }
  | { tipo: "FALLAR"; motivo: string };

function transicion(estado: Estado, evento: Evento): Estado {
  switch (estado.tipo) {
    case "inactivo":
      return evento.tipo === "INICIAR" ? { tipo: "subiendo", progreso: 0 } : estado;
    case "subiendo":
      if (evento.tipo === "PROGRESO") return { ...estado, progreso: Math.min(100, evento.valor) };
      if (evento.tipo === "COMPLETAR") return { tipo: "listo", url: evento.url };
      if (evento.tipo === "FALLAR") return { tipo: "fallido", motivo: evento.motivo };
      return estado;
    case "listo":
    case "fallido":
      return evento.tipo === "INICIAR" ? { tipo: "subiendo", progreso: 0 } : estado;
  }
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Con el `switch` exhaustivo y un tipo de retorno anotado, TypeScript verifica que todas las ramas devuelven un `Estado` válido. Si añades un estado nuevo, el compilador señala que la función ya no devuelve en todos los caminos.",
        },
        { type: "h2", text: "Varianza en dos minutos" },
        {
          type: "p",
          text: "Si `Gato` es subtipo de `Animal`, ¿es `Array<Gato>` subtipo de `Array<Animal>`? TypeScript dice que sí (covarianza), aunque no es del todo seguro: podrías meter un `Perro` en un array de gatos a través de la referencia ancha. Por eso conviene recibir `readonly Animal[]` cuando una función solo lee. Para parámetros de funciones, con `strictFunctionTypes` la relación se invierte (contravarianza): un manejador que acepta `Animal` sirve donde se pide uno de `Gato`, no al revés. Puedes documentar la varianza de un genérico con las anotaciones `in` y `out` (`interface Productor<out T>`).",
        },
        {
          type: "p",
          text: "Estos patrones tienen un coste: más tipos que mantener y funciones constructoras en las fronteras. Aplícalos donde un error sea caro: dinero, permisos, identificadores que se mezclan, flujos con muchos estados.",
        },
      ],
      keyTakeaways: [
        "Los branded types distinguen valores con la misma forma y obligan a pasar por un validador.",
        "Un tipo Result hace que los errores esperables formen parte de la firma.",
        "Estados y eventos como uniones discriminadas producen máquinas de estado verificables.",
        "Recibe `readonly T[]` cuando solo lees para evitar problemas de varianza.",
      ],
    },
    {
      slug: "typescript-apis-type-safe-y-validacion-en-runtime",
      title: "APIs type-safe y validación en runtime",
      summary:
        "Valida datos externos con esquemas tipo Zod, deriva tipos con `z.infer`, comparte contratos entre cliente y servidor y evita los `as` peligrosos.",
      skillId: "typescript",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Los tipos de TypeScript desaparecen al compilar. Todo lo que entra a tu programa desde fuera, como el cuerpo de una petición HTTP, una respuesta de API, una variable de entorno, `localStorage` o un mensaje de una cola, es `unknown` hasta que lo compruebes. En producción, este es el punto exacto donde los sistemas tipados fallan.",
        },
        { type: "h2", text: "El problema del as" },
        {
          type: "code",
          lang: "ts",
          code: `interface Usuario { id: number; email: string }

// ❌ Mentira al compilador: si la API cambia, el error explota lejos de aquí
const usuario = (await res.json()) as Usuario;
usuario.email.toLowerCase(); // TypeError en runtime si email es null`,
        },
        {
          type: "p",
          text: "El cast no comprueba nada. El fallo aparece después, en otra parte del código, con un mensaje que no apunta al origen. La solución es validar en la frontera y fallar pronto, con un error que diga qué campo vino mal.",
        },
        { type: "h2", text: "Esquemas como fuente de verdad" },
        {
          type: "p",
          text: "Librerías como **Zod** (v4), **Valibot** o **ArkType** te permiten declarar un esquema que hace dos cosas: valida en runtime y genera el tipo estático. Así no duplicas la definición y es imposible que el tipo y la validación se desincronicen. Todas implementan Standard Schema, una interfaz común que permite a frameworks aceptar cualquiera de ellas.",
        },
        {
          type: "code",
          lang: "ts",
          code: `import { z } from "zod";

const UsuarioSchema = z.object({
  id: z.number().int().positive(),
  email: z.email(),
  nombre: z.string().min(1).max(100),
  rol: z.enum(["admin", "editor", "lector"]).default("lector"),
  creadoEn: z.coerce.date(),
});

type Usuario = z.infer<typeof UsuarioSchema>;

async function obtenerUsuario(id: number): Promise<Usuario> {
  const res = await fetch(\`/api/usuarios/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const resultado = UsuarioSchema.safeParse(await res.json());
  if (!resultado.success) {
    // Registra el detalle para depurar; no lo muestres tal cual al usuario final
    console.error(z.prettifyError(resultado.error));
    throw new Error("Respuesta de la API con formato inesperado");
  }
  return resultado.data;
}`,
          caption: "`safeParse` devuelve una unión discriminada: el mismo patrón Result de la lección anterior.",
        },
        { type: "h2", text: "Validar en el servidor" },
        {
          type: "p",
          text: "En el backend, valida cada entrada antes de tocar la lógica de negocio: cuerpo, parámetros de ruta, query string y cabeceras relevantes. Un esquema bien definido es además una defensa de seguridad: rechaza propiedades inesperadas (por ejemplo, alguien que envía `rol: \"admin\"` al registrarse, un ataque de **mass assignment**), limita longitudes para evitar abusos y convierte tipos de forma controlada.",
        },
        {
          type: "list",
          items: [
            "Usa objetos estrictos o elimina claves desconocidas; nunca pases el cuerpo completo a tu ORM.",
            "Define límites: longitud máxima de strings, tamaño de arrays, rangos numéricos.",
            "Valida también las variables de entorno al arrancar: si falta `DATABASE_URL`, falla en el arranque y no en la primera petición.",
            "Devuelve errores 400 con la ruta del campo inválido, sin filtrar trazas internas.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "La validación del cliente es para la experiencia de usuario; la del servidor es para la seguridad. Nunca confíes en que el frontend ya validó: cualquiera puede llamar a tu API con `curl`.",
        },
        { type: "h2", text: "Contratos compartidos de extremo a extremo" },
        {
          type: "p",
          text: "Cuando cliente y servidor están en TypeScript, puedes compartir los esquemas en un paquete común o usar herramientas que propagan los tipos automáticamente: **tRPC** y los clientes RPC de Hono infieren los tipos de respuesta a partir del código del servidor; OpenAPI con generadores como `openapi-typescript` produce tipos a partir de una especificación, útil cuando el backend está en otro lenguaje. La elección depende del acoplamiento: RPC tipado para un monorepo propio, OpenAPI para APIs públicas o equipos con distintos stacks.",
        },
        { type: "h2", text: "Errores comunes" },
        {
          type: "list",
          items: [
            "Validar solo la forma exterior y castear el resto (`data.items as Item[]`).",
            "Usar `z.any()` en campos difíciles: es un agujero en el contrato.",
            "Lanzar el error de validación completo al cliente, revelando la estructura interna.",
            "Olvidar que `JSON.parse` devuelve `any`: envuélvelo en una función que devuelva `unknown`.",
          ],
        },
        {
          type: "p",
          text: "Sobre rendimiento: validar tiene un coste, pero casi siempre es despreciable frente a la latencia de red o de base de datos. Si validas respuestas muy grandes en rutas calientes, mide antes de optimizar; librerías como Valibot o los validadores compilados de ArkType y TypeBox son más rápidas o más ligeras para el bundle. Lo que nunca compensa es quitar la validación en la frontera para ganar unos microsegundos.",
        },
      ],
      keyTakeaways: [
        "Todo dato externo es `unknown` hasta que lo valides; `as` no valida nada.",
        "Un esquema (Zod, Valibot, ArkType) valida en runtime y genera el tipo con `infer`.",
        "Validar en el servidor protege contra mass assignment y entradas abusivas.",
        "Comparte contratos con RPC tipado en monorepos u OpenAPI entre stacks distintos.",
      ],
    },
    {
      slug: "typescript-migrar-javascript-y-testing-de-tipos",
      title: "Migrar de JavaScript a TypeScript y mantener la calidad",
      summary:
        "Migra un proyecto JavaScript de forma incremental con allowJs, checkJs y JSDoc, prueba tus tipos y evita los errores comunes en producción.",
      skillId: "typescript",
      level: "avanzado",
      minutes: 18,
      module: "En producción",
      blocks: [
        {
          type: "p",
          text: "Pocos equipos empiezan de cero: lo habitual es heredar una base de código JavaScript con años de historia. Migrarla de golpe congela el desarrollo durante semanas; migrarla de forma **incremental** permite seguir entregando funcionalidades mientras la seguridad de tipos crece archivo a archivo.",
        },
        { type: "h2", text: "Estrategia incremental" },
        {
          type: "list",
          ordered: true,
          items: [
            "Añade TypeScript y un `tsconfig.json` con `allowJs: true` y `checkJs: false`. Nada cambia todavía, pero el pipeline ya ejecuta `tsc --noEmit`.",
            "Instala los `@types` de tus dependencias y corrige los errores de configuración (módulos, rutas, alias).",
            "Activa `strict` desde el principio para los archivos `.ts` nuevos. Los `.js` no se ven afectados hasta que los conviertas.",
            "Renombra archivos de las hojas hacia la raíz: primero utilidades sin dependencias, después servicios y por último los puntos de entrada.",
            "Activa `checkJs` cuando queden pocos archivos `.js`, o añade `// @ts-check` a archivos concretos para empezar a revisarlos sin renombrarlos.",
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prioriza los módulos con más bugs o más cambios: el tipado aporta más donde más se toca el código. Herramientas como `git log --format= --name-only | sort | uniq -c | sort -rn` te muestran qué archivos cambian más a menudo.",
        },
        { type: "h2", text: "JSDoc: tipos sin cambiar de extensión" },
        {
          type: "p",
          text: "TypeScript entiende anotaciones JSDoc en archivos JavaScript. Es una forma válida de tipar código que no puede pasar por un paso de compilación, o un escalón intermedio en la migración. Algunas librerías populares incluso se mantienen así, generando sus `.d.ts` a partir de JSDoc.",
        },
        {
          type: "code",
          lang: "js",
          code: `// @ts-check

/**
 * @typedef {{ sku: string; cantidad: number; precio: number }} Linea
 */

/**
 * Calcula el total de un carrito.
 * @param {Linea[]} lineas
 * @param {number} [descuento] porcentaje entre 0 y 100
 * @returns {number}
 */
export function totalCarrito(lineas, descuento = 0) {
  const bruto = lineas.reduce((acc, l) => acc + l.cantidad * l.precio, 0);
  return Math.round(bruto * (1 - descuento / 100) * 100) / 100;
}

// totalCarrito([{ sku: "A", cantidad: "2", precio: 5 }]);
// Error: 'string' no es asignable a 'number'`,
        },
        { type: "h2", text: "Gestionar la deuda con disciplina" },
        {
          type: "p",
          text: "Durante la migración aparecerán `any` y supresiones. No es un problema si son **visibles y medibles**. Prefiere `// @ts-expect-error` sobre `// @ts-ignore`: el primero falla cuando el error desaparece, de modo que no quedan supresiones huérfanas. Con typescript-eslint activa reglas como `no-explicit-any`, `no-floating-promises` y `no-unsafe-assignment` (estas últimas requieren linting con información de tipos) y cuenta cuántas excepciones quedan en cada sprint.",
        },
        { type: "h2", text: "Testear tus tipos" },
        {
          type: "p",
          text: "Los tipos son código: si una utilidad genérica deja de inferir bien, nadie lo notará hasta que alguien pierda autocompletado o, peor, un error deje de detectarse. Vitest incluye `expectTypeOf` y `assertType`, que se comprueban con el chequeador de tipos.",
        },
        {
          type: "code",
          lang: "ts",
          code: `import { describe, it, expect, expectTypeOf } from "vitest";
import { parseEmail, type Email } from "../src/email";

describe("parseEmail", () => {
  it("normaliza y valida", () => {
    expect(parseEmail("  Ana@Ejemplo.com ")).toBe("ana@ejemplo.com");
    expect(parseEmail("no-es-email")).toBeNull();
  });

  it("devuelve el tipo marcado", () => {
    expectTypeOf(parseEmail).returns.toEqualTypeOf<Email | null>();
    // @ts-expect-error un string normal no es un Email
    const e: Email = "ana@ejemplo.com";
  });
});`,
        },
        { type: "h2", text: "Errores comunes en producción" },
        {
          type: "list",
          items: [
            "Confiar en que \"compila\" significa \"funciona\": los tipos no sustituyen a los tests ni a la validación de entradas.",
            "Usar `enum` numéricos, que aceptan cualquier número y generan código en runtime; prefiere uniones de literales u objetos `as const`.",
            "Abusar de `!` para callar `strictNullChecks` en lugar de modelar el caso ausente.",
            "No ejecutar el chequeo de tipos en CI porque \"el bundler compila igual\".",
            "Exportar tipos internos de implementación y romper a los consumidores en cada refactor; expón contratos pequeños y estables.",
          ],
        },
        {
          type: "p",
          text: "Una migración exitosa no se mide por el porcentaje de archivos `.ts`, sino por la confianza del equipo al cambiar código. Si los refactors se vuelven aburridos y los bugs de `undefined` desaparecen de tus alertas, vas por buen camino.",
        },
      ],
      keyTakeaways: [
        "Migra de forma incremental con `allowJs`, de las hojas a la raíz y con `strict` en lo nuevo.",
        "JSDoc con `// @ts-check` aporta tipos sin cambiar la extensión del archivo.",
        "Prefiere `@ts-expect-error` a `@ts-ignore` y mide la deuda de `any`.",
        "Prueba tus tipos con `expectTypeOf` y ejecuta `tsc --noEmit` en CI.",
      ],
    },
  ],
};

export default track;
